import Mux from "@mux/mux-node";
import { createClient } from "@supabase/supabase-js";

/*
  mux-token — RevaultAI

  Mints the short-lived tokens a signed Mux playback id needs, but only for
  somebody entitled to the film.

  WHY THIS EXISTS

  Every Mux asset here was created with playback_policy ["public"], premium
  ones included, so stream.mux.com answered the playback id with 200 and no
  token at all and the id itself sits in the page source. The paywall was a
  thing the interface drew, not a thing that existed. This is the other half
  of fixing that: the assets become signed, and the only route to a token runs
  through the same entitlement rule get-video-url already uses, which is the
  creator or anybody holding a purchase row.

  THREE TOKENS, NOT ONE

  Mux Player asks for the video, the poster image and the scrubbing
  storyboard, and each is a separate claim. Minting only the video token gives
  a film that plays with a broken poster and no scrub preview, which looks
  like a bug and is harder to diagnose than no playback at all.

  TWO HOURS

  Long enough to watch a film and pause for a phone call, short enough that a
  token copied out of a network tab is worthless by the evening. The viewer
  simply reloads if they leave it longer.
*/

const EXPIRATION = "2h";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  if (!process.env.MUX_SIGNING_KEY_ID || !process.env.MUX_SIGNING_KEY_PRIVATE) {
    console.error("[mux-token] signing key is not configured");
    return res.status(500).json({ error: "Playback is not configured." });
  }

  const supabase = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  try {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    const { data: auth } = await supabase.auth.getUser(token);
    const user = auth?.user;
    if (!user) return res.status(401).json({ error: "Sign in to watch this film." });

    const id = String(req.body?.creationId ?? "").trim();
    if (!id) return res.status(400).json({ error: "Which film?" });

    const { data: creation } = await supabase
      .from("creations")
      .select("id, user_id, is_premium, mux_playback_id, mux_signed")
      .eq("id", id)
      .maybeSingle();

    if (!creation?.mux_playback_id) return res.status(404).json({ error: "No film there." });

    // A public asset needs nothing. Saying so plainly beats minting a token
    // that Mux will reject for a playback id that never asked for one.
    if (!creation.mux_signed) return res.status(200).json({ tokens: null, signed: false });

    /*
      The same rule as get-video-url: the creator, or a purchase row. Written
      out here rather than imported because that file answers a different
      question about a different storage system, and a shared helper that
      tried to serve both would end up with a flag deciding which rules apply,
      which is how an entitlement check quietly loses a branch.
    */
    let allowed = creation.user_id === user.id;
    if (!allowed && creation.is_premium) {
      const { data: purchase } = await supabase
        .from("purchases").select("user_id")
        .eq("user_id", user.id).eq("creation_id", id)
        .limit(1).maybeSingle();
      allowed = !!purchase;
    }
    if (!creation.is_premium) allowed = true;

    if (!allowed) return res.status(403).json({ error: "This film has not been unlocked on your account." });

    const mux = new Mux({
      tokenId: process.env.MUX_TOKEN_ID,
      tokenSecret: process.env.MUX_TOKEN_SECRET,
    });

    const tokens = await mux.jwt.signPlaybackId(creation.mux_playback_id, {
      keyId: process.env.MUX_SIGNING_KEY_ID,
      keySecret: process.env.MUX_SIGNING_KEY_PRIVATE,
      expiration: EXPIRATION,
      type: ["video", "thumbnail", "storyboard"],
    });

    return res.status(200).json({ tokens, signed: true });
  } catch (err) {
    console.error("[mux-token]", err);
    return res.status(500).json({ error: "Could not prepare playback." });
  }
}
