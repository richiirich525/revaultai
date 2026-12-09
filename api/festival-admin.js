import Mux from "@mux/mux-node";
import { createClient } from "@supabase/supabase-js";
import { requireAdmin } from "./_requireAdmin.js";

/*
  festival-admin — RevaultAI Festivals

  Everything an admin does to a festival. One route with an action rather than
  nine routes, because the authorization is identical for all of them and nine
  copies of a security check is nine chances to leave one out.

  WHY THE BROWSER CANNOT DO ANY OF THIS DIRECTLY

  The festivals tables have select policies and no insert, update or delete
  policies at all. That is not an oversight. A signed-in voter's token can
  read a published festival and their own vote, and can write nothing. Every
  write here goes through the service role after requireAdmin has run.

  RESULTS ARE DIFFERENT FOR THE ADMIN

  festival_results() hides the tally in reveal mode until the reveal happens,
  for everyone. The admin needs to see totals before deciding to reveal, so
  the totals below are read directly through the service role rather than
  through that function. The hiding is a promise to the audience, not to you.
*/

const STATUSES = ["draft", "voting_open", "voting_closed", "results_revealed"];
const MODES = ["live", "reveal"];
const RULES = ["per_festival", "per_film"];

const HOSTS = [
  "https://www.youtube.com/", "https://youtube.com/", "https://youtu.be/",
  "https://vimeo.com/", "https://player.vimeo.com/",
];

function clean(v, max = 200) {
  const s = String(v ?? "").trim();
  return s ? s.slice(0, max) : null;
}

function bad(res, msg) {
  res.status(400).json({ error: msg });
  return null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const supabase = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const user = await requireAdmin(req, res, supabase);
  if (!user) return;

  const { action } = req.body || {};

  try {
    if (action === "list") {
      const { data: festivals, error } = await supabase
        .from("festivals").select("*").order("created_at", { ascending: false });
      if (error) throw error;

      const { data: finalists } = await supabase
        .from("festival_finalists").select("*").order("sort_order");

      // One query for every tally rather than one per festival. The admin
      // screen shows all of them at once and this list will outlive the first
      // festival on it.
      const { data: votes } = await supabase
        .from("festival_votes").select("festival_id, finalist_id");

      const tally = {};
      for (const v of votes ?? []) {
        tally[v.festival_id] = tally[v.festival_id] || { total: 0, byFinalist: {} };
        tally[v.festival_id].total += 1;
        tally[v.festival_id].byFinalist[v.finalist_id] =
          (tally[v.festival_id].byFinalist[v.finalist_id] || 0) + 1;
      }

      return res.status(200).json({ festivals: festivals ?? [], finalists: finalists ?? [], tally });
    }

    if (action === "list_films") {
      /*
        Read through the service role rather than the public film list.

        fetchCreations filters internal accounts out, and the admin's own
        films live on one of those, so the public list is precisely the list
        that does not contain the films he wants to put in his own festival.
        This is also the only way unapproved and pending films are selectable,
        which matters when a festival is being built before its finalists have
        been through review.
      */
      const { data, error } = await supabase
        .from("creations")
        .select("id, title, youtube_id, vimeo_id, mux_playback_id, thumbnail_image, hero_image, user_id, created_at")
        .or("youtube_id.not.is.null,vimeo_id.not.is.null,mux_playback_id.not.is.null")
        .order("created_at", { ascending: false })
        .limit(300);
      if (error) throw error;

      const ids = [...new Set((data ?? []).map((c) => c.user_id).filter(Boolean))];
      const { data: people } = await supabase
        .from("profiles").select("id, display_name, username").in("id", ids);
      const nameOf = Object.fromEntries((people ?? []).map((p) => [p.id, p.display_name || p.username || ""]));

      return res.status(200).json({
        films: (data ?? []).map((c) => ({
          id: c.id,
          title: c.title,
          creator: nameOf[c.user_id] || "",
          poster: c.thumbnail_image || c.hero_image || null,
        })),
      });
    }

    if (action === "create_festival") {
      const b = req.body;
      const slug = clean(b.slug, 60);
      const name = clean(b.name, 160);
      if (!slug || !name) return bad(res, "A festival needs a name and a slug.");
      if (slug !== slug.toLowerCase() || /\s/.test(slug)) {
        return bad(res, "The slug must be lowercase with no spaces.");
      }
      const accent = clean(b.accent_color, 7);
      if (accent && !/^#[0-9a-fA-F]{6}$/.test(accent)) {
        return bad(res, "The accent color must be a six digit hex value like #7B3FE4.");
      }
      if (b.results_mode && !MODES.includes(b.results_mode)) return bad(res, "Unknown results mode.");
      if (b.vote_rule && !RULES.includes(b.vote_rule)) return bad(res, "Unknown vote rule.");

      const { data, error } = await supabase.from("festivals").insert({
        slug,
        name,
        host_name: clean(b.host_name, 120),
        host_logo_url: clean(b.host_logo_url, 500),
        accent_color: accent,
        description: clean(b.description, 1000),
        voting_opens_at: b.voting_opens_at || null,
        voting_closes_at: b.voting_closes_at || null,
        results_mode: b.results_mode || "reveal",
        vote_rule: b.vote_rule || "per_festival",
        allow_change: !!b.allow_change,
        is_demo: !!b.is_demo,
      }).select().single();

      if (error) {
        if (error.code === "23505") return bad(res, "That slug is already taken.");
        throw error;
      }
      return res.status(200).json({ festival: data });
    }

    if (action === "set_status") {
      const { festival_id, status } = req.body;
      if (!festival_id || !STATUSES.includes(status)) return bad(res, "Unknown status.");

      /*
        Revealing is a one way door. Once an audience has seen a winner you
        cannot un-see it, so revealed_at is stamped when the reveal happens
        and never cleared here. Putting a revealed festival back to
        voting_open would reopen voting on a published result.
      */
      const patch = { status };
      if (status === "results_revealed") patch.revealed_at = new Date().toISOString();

      if (status === "voting_open") {
        const { data: f } = await supabase
          .from("festivals").select("revealed_at").eq("id", festival_id).single();
        if (f?.revealed_at) {
          return bad(res, "This festival's results have already been revealed. Voting cannot be reopened.");
        }
      }

      const { error } = await supabase.from("festivals").update(patch).eq("id", festival_id);
      if (error) throw error;
      return res.status(200).json({ ok: true, status });
    }

    if (action === "add_finalist") {
      const b = req.body;
      if (!b.festival_id) return bad(res, "Which festival?");
      const title = clean(b.title, 200);
      if (!title) return bad(res, "A finalist needs a title.");

      const url = clean(b.external_url, 500);
      const creationId = clean(b.creation_id, 64);
      if (!!url === !!creationId) {
        return bad(res, "Give either a RevaultAI film or an external link, not both and not neither.");
      }
      if (url && !HOSTS.some((h) => url.startsWith(h))) {
        return bad(res, "External links must be YouTube or Vimeo.");
      }

      const runtime = b.runtime_seconds == null ? null : Number(b.runtime_seconds);
      if (runtime !== null && (!Number.isInteger(runtime) || runtime <= 0 || runtime >= 36000)) {
        return bad(res, "Runtime should be a whole number of seconds.");
      }

      const { data: last } = await supabase
        .from("festival_finalists").select("sort_order")
        .eq("festival_id", b.festival_id)
        .order("sort_order", { ascending: false }).limit(1).maybeSingle();

      const { data, error } = await supabase.from("festival_finalists").insert({
        festival_id: b.festival_id,
        creation_id: creationId || null,
        external_url: url || null,
        title,
        creator_name: clean(b.creator_name, 120),
        poster_url: clean(b.poster_url, 500),
        runtime_seconds: runtime,
        sort_order: (last?.sort_order ?? 0) + 1,
      }).select().single();

      if (error) throw error;
      return res.status(200).json({ finalist: data });
    }

    if (action === "remove_finalist") {
      const { finalist_id } = req.body;
      if (!finalist_id) return bad(res, "Which finalist?");
      const { error } = await supabase.from("festival_finalists").delete().eq("id", finalist_id);
      if (error) throw error;
      return res.status(200).json({ ok: true });
    }

    if (action === "fetch_runtimes") {
      /*
        Durations, read from the source rather than typed in.

        A runtime is a fact about the file, so asking a person to key it in is
        asking for a wrong one. Mux knows it exactly. YouTube does not say
        through oEmbed, and the Data API needs a key this project does not
        have, so those finalists keep whatever was entered by hand and are
        reported back as skipped rather than silently left at null.
      */
      const { festival_id } = req.body;
      if (!festival_id) return bad(res, "Which festival?");

      const { data: finalists } = await supabase
        .from("festival_finalists").select("id, title, creation_id, external_url, runtime_seconds")
        .eq("festival_id", festival_id);

      const ids = (finalists ?? []).map((f) => f.creation_id).filter(Boolean);
      const { data: films } = ids.length
        ? await supabase.from("creations").select("id, mux_playback_id").in("id", ids)
        : { data: [] };
      const muxOf = Object.fromEntries((films ?? []).map((c) => [c.id, c.mux_playback_id]));

      const mux = new Mux({
        tokenId: process.env.MUX_TOKEN_ID,
        tokenSecret: process.env.MUX_TOKEN_SECRET,
      });

      const filled = [];
      const skipped = [];
      for (const f of finalists ?? []) {
        const playbackId = f.creation_id ? muxOf[f.creation_id] : null;
        if (!playbackId) { skipped.push({ title: f.title, why: "not a Mux film" }); continue; }
        try {
          const pb = await mux.video.playbackIds.retrieve(playbackId);
          const assetId = pb.object?.id;
          const asset = assetId ? await mux.video.assets.retrieve(assetId) : null;
          const seconds = asset?.duration ? Math.round(asset.duration) : null;
          if (!seconds) { skipped.push({ title: f.title, why: "Mux has no duration yet" }); continue; }
          await supabase.from("festival_finalists").update({ runtime_seconds: seconds }).eq("id", f.id);
          filled.push({ title: f.title, runtime: seconds });
        } catch (err) {
          skipped.push({ title: f.title, why: String(err?.message ?? err).slice(0, 120) });
        }
      }
      return res.status(200).json({ filled, skipped });
    }

    if (action === "export_csv") {
      const { festival_id } = req.body;
      if (!festival_id) return bad(res, "Which festival?");

      const { data: rows, error } = await supabase
        .from("festival_votes")
        .select("created_at, finalist_id, user_id")
        .eq("festival_id", festival_id)
        .order("created_at");
      if (error) throw error;

      const { data: finalists } = await supabase
        .from("festival_finalists").select("id, title").eq("festival_id", festival_id);
      const titleOf = Object.fromEntries((finalists ?? []).map((f) => [f.id, f.title]));

      /*
        A title containing a comma or a quote has to survive Excel. Doubling
        the quotes and wrapping is the whole of RFC 4180 and it is less work
        than explaining to a host why their film is split across two columns.
      */
      const esc = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';
      const lines = ["voted_at,film,voter_id"];
      for (const r of rows ?? []) {
        lines.push([esc(r.created_at), esc(titleOf[r.finalist_id] ?? r.finalist_id), esc(r.user_id)].join(","));
      }
      return res.status(200).json({ csv: lines.join("\n"), rows: (rows ?? []).length });
    }

    if (action === "reset_demo") {
      const { festival_id } = req.body;
      if (!festival_id) return bad(res, "Which festival?");

      /*
        Only ever a demo. A reset button that could empty a real festival's
        votes is one misclick away from destroying a result a host has already
        announced, so the check is here and not only in the interface.
      */
      const { data: f } = await supabase
        .from("festivals").select("is_demo, name").eq("id", festival_id).single();
      if (!f?.is_demo) {
        return bad(res, "That is not the demo festival. Votes can only be reset on the demo.");
      }

      const { error } = await supabase.from("festival_votes").delete().eq("festival_id", festival_id);
      if (error) throw error;
      await supabase.from("festival_vote_log").delete().eq("festival_id", festival_id);
      await supabase.from("festivals")
        .update({ revealed_at: null, status: "voting_open" }).eq("id", festival_id);

      return res.status(200).json({ ok: true });
    }

    return bad(res, "Unknown action.");
  } catch (err) {
    console.error("[festival-admin]", action, err);
    return res.status(500).json({ error: "Something went wrong. Check the logs." });
  }
}
