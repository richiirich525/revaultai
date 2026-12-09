import Mux from "@mux/mux-node";
import { createClient } from "@supabase/supabase-js";
import { requireAdmin } from "./_requireAdmin.js";

/*
  mux-unsign-premium — RevaultAI

  Puts the premium films back on public Mux playback ids.

  WHY THIS EXISTS, WHICH IS WORTH WRITING DOWN

  On 2026-12-08 I read the film page, saw MuxPlayer rendering for a premium
  film regardless of purchase, and called it a paywall bypass. It was not. On
  RevaultAI a premium film is free to WATCH and paid to DOWNLOAD, and that
  download is gated by get-video-url, which was working correctly the whole
  time. Signing the playback ids took seven films off the site for everybody,
  which is the opposite of what the premium tier is for: people cannot decide
  to buy a film they are no longer allowed to see.

  The lesson is not about Mux. I diagnosed intent from code without asking what
  the feature was for, and then acted on it.

  Same ordering care as the signing route, for the same reason: create the new
  public id, point the film at it, and only then delete the signed one. A
  failure in the middle leaves a film reachable by an id that still works.
*/

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const supabase = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const user = await requireAdmin(req, res, supabase);
  if (!user) return;

  const apply = req.body?.apply === true;

  try {
    const { data: films, error } = await supabase
      .from("creations")
      .select("id, title, mux_playback_id, mux_signed")
      .eq("mux_signed", true)
      .not("mux_playback_id", "is", null);
    if (error) throw error;

    if (!apply) {
      return res.status(200).json({
        dryRun: true,
        wouldRestore: (films ?? []).map((f) => ({ id: f.id, title: f.title })),
      });
    }

    const mux = new Mux({
      tokenId: process.env.MUX_TOKEN_ID,
      tokenSecret: process.env.MUX_TOKEN_SECRET,
    });

    const done = [];
    const failed = [];

    for (const film of films ?? []) {
      try {
        const pb = await mux.video.playbackIds.retrieve(film.mux_playback_id);
        const assetId = pb.object?.id;
        if (!assetId) throw new Error("playback id is not attached to an asset");

        const pub = await mux.video.assets.createPlaybackId(assetId, { policy: "public" });
        if (!pub?.id) throw new Error("Mux did not return a public playback id");

        const { error: upErr } = await supabase
          .from("creations")
          .update({ mux_playback_id: pub.id, mux_signed: false })
          .eq("id", film.id);
        if (upErr) throw upErr;

        await mux.video.assets.deletePlaybackId(assetId, film.mux_playback_id);
        done.push({ id: film.id, title: film.title });
      } catch (err) {
        console.error("[mux-unsign-premium]", film.id, err);
        failed.push({ id: film.id, title: film.title, error: String(err?.message ?? err).slice(0, 200) });
      }
    }

    return res.status(200).json({ dryRun: false, restored: done, failed });
  } catch (err) {
    console.error("[mux-unsign-premium]", err);
    return res.status(500).json({ error: "Could not restore the premium films." });
  }
}
