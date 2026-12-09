import Mux from "@mux/mux-node";
import { createClient } from "@supabase/supabase-js";

export const config = {
  api: { bodyParser: false },
};

async function getRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const rawBody = await getRawBody(req);
  
// Verify the webhook actually came from Mux
  const webhookSecret = process.env.MUX_WEBHOOK_SECRET;
  if (webhookSecret) {
    try {
      const mux = new Mux({
        tokenId: process.env.MUX_TOKEN_ID,
        tokenSecret: process.env.MUX_TOKEN_SECRET,
      });
      mux.webhooks.verifySignature(rawBody, req.headers, webhookSecret);
    } catch (err) {
      console.error("[mux-webhook] Signature verification failed:", err.message);
      return res.status(401).json({ error: "Invalid webhook signature" });
    }
  }

  let event;
  try {
    event = JSON.parse(rawBody.toString());
  } catch {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  if (event.type !== "video.asset.ready") {
    return res.status(200).json({ received: true });
  }

  const asset      = event.data;
  const playbackId = asset.playback_ids?.[0]?.id;
  const assetId    = asset.id;
  const creationId = asset.passthrough;

  if (!playbackId) {
    console.error("[mux-webhook] No playback ID on asset:", assetId);
    return res.status(200).json({ received: true });
  }

  const thumbnailUrl = `https://image.mux.com/${playbackId}/thumbnail.jpg?time=0&width=1200`;
  const previewUrl   = `https://image.mux.com/${playbackId}/animated.gif?start=0&end=4&width=640`;

  const supabase = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );
console.log("[mux-webhook] Looking for mux_asset_id:", assetId);
  const { error } = await supabase
    .from("creations")
    .update({
      thumbnail_image: thumbnailUrl,
      preview_video:   previewUrl,
      hero_image:      thumbnailUrl,
      mux_asset_id:    assetId,
      /*
        The playback id, which this handler has had in its hand since line 51
        and did not write until 2026-12-09.

        It was used to build the thumbnail and preview URLs above and then
        thrown away, so the only thing that ever stored it was api/mux-status,
        which the browser polls while the creator waits. Close the tab before
        Mux finishes and the film ends up with a poster and no player, for
        good: the film page has no branch for an upload with no playback id,
        so it draws the still and nothing else. That is what happened to
        "Sute film" four minutes after it was uploaded.

        api/backfill-playback-ids exists because of this. A repair tool for a
        missing line.
      */
      mux_playback_id: playbackId,
    })
    .eq("mux_asset_id", assetId);

if (error) {
  console.error("[mux-webhook] DB update failed:", error.message);
  return res.status(500).json({ error: error.message });
}

  console.log("[mux-webhook] Updated creation:", { assetId, playbackId, creationId });
  return res.status(200).json({ received: true });
}