import Mux from "@mux/mux-node";
import { createClient } from "@supabase/supabase-js";
import { requireAdmin } from "./_requireAdmin.js";

/*
  mux-sign-premium — RevaultAI

  Turns the premium films from public Mux assets into signed ones, which is
  what actually closes the paywall. Admin only, and it reports before it acts.

  HOW MUX WORKS HERE, BECAUSE IT IS NOT OBVIOUS

  A playback id's policy cannot be changed. The only way to make an asset
  private is to create a SECOND playback id with policy "signed", point at
  that one, and then delete the public id. Until that last delete happens the
  old public id still plays, so a half-finished run leaves the film exactly as
  exposed as it was.

  The order below is deliberate: create the signed id, write it to the row,
  and only then delete the public one. Done the other way round, a failure in
  the middle leaves a film with a playback id that no longer exists, which is
  a black player for people who have paid. This way the worst case is a film
  that is private in our database and still quietly reachable by its old id,
  which is no worse than today and is fixed by running this again.

  DRY RUN BY DEFAULT. Pass { apply: true } to actually change anything.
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
      .select("id, title, is_premium, mux_playback_id, mux_signed")
      .eq("is_premium", true)
      .not("mux_playback_id", "is", null);
    if (error) throw error;

    const todo = (films ?? []).filter((f) => !f.mux_signed);
    if (!apply) {
      return res.status(200).json({
        dryRun: true,
        premiumOnMux: (films ?? []).length,
        alreadySigned: (films ?? []).length - todo.length,
        wouldSign: todo.map((f) => ({ id: f.id, title: f.title })),
      });
    }

    const mux = new Mux({
      tokenId: process.env.MUX_TOKEN_ID,
      tokenSecret: process.env.MUX_TOKEN_SECRET,
    });

    const done = [];
    const failed = [];

    for (const film of todo) {
      try {
        // Which asset does this public playback id belong to?
        const pb = await mux.video.playbackIds.retrieve(film.mux_playback_id);
        const assetId = pb.object?.id;
        if (!assetId) throw new Error("playback id is not attached to an asset");

        const signed = await mux.video.assets.createPlaybackId(assetId, { policy: "signed" });
        if (!signed?.id) throw new Error("Mux did not return a signed playback id");

        const { error: upErr } = await supabase
          .from("creations")
          .update({ mux_playback_id: signed.id, mux_signed: true })
          .eq("id", film.id);
        if (upErr) throw upErr;

        // Only now. Until this line the old id still plays, which is the safe
        // direction to fail in.
        await mux.video.assets.deletePlaybackId(assetId, film.mux_playback_id);

        done.push({ id: film.id, title: film.title });
      } catch (err) {
        console.error("[mux-sign-premium]", film.id, err);
        failed.push({ id: film.id, title: film.title, error: String(err?.message ?? err).slice(0, 200) });
      }
    }

    return res.status(200).json({ dryRun: false, signed: done, failed });
  } catch (err) {
    console.error("[mux-sign-premium]", err);
    return res.status(500).json({ error: "Could not sign the premium films." });
  }
}
