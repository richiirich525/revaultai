import { createClient } from "@supabase/supabase-js";
import crypto from "crypto";
import { Readable } from "stream";
import { S3Client, GetObjectCommand } from "@aws-sdk/client-s3";
import { r2KeyFor } from "./rescue-sets.js";

/*
  set-asset — RevaultAI
  Serves a generated set's files through our own domain, so the browser never
  fetches World Labs directly and no cross-origin rules apply. Links are signed
  and short-lived, and the API key never leaves the server.
*/

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
const MARBLE = "https://api.worldlabs.ai/marble/v1";

/*
  The bucket is PRIVATE. This is the third time this codebase has had to
  learn that: check-fal.mjs records the first two, where generate-video.js
  handed fal a stored R2 link and fal got a 403.

  R2_PUBLIC_URL is a carrier form. It records where an object lives, and it
  is not a URL anyone can fetch. The first version of this file fetched it
  directly and treated any failure as "no saved copy yet, fall back to
  Marble", so all 36 rescued files answered 401 and the fallback hid it
  perfectly. The Saved sets check is what found it.

  Reading through the S3 client with credentials is the fix, and it needs no
  presigning because this route already proxies the bytes itself.
*/
function setsR2() {
  const accountId = process.env.R2_ACCOUNT_ID;
  if (!accountId || !process.env.R2_BUCKET_NAME) return null;
  return new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
  });
}
const SECRET = () => process.env.SET_ASSET_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "";

const KINDS = {
  full: { pick: (a) => a?.splats?.spz_urls?.full_res, type: "application/octet-stream" },
  "500k": { pick: (a) => a?.splats?.spz_urls?.["500k"], type: "application/octet-stream" },
  "100k": { pick: (a) => a?.splats?.spz_urls?.["100k"], type: "application/octet-stream" },
  collider: { pick: (a) => a?.mesh?.collider_mesh_url, type: "model/gltf-binary" },
  pano: { pick: (a) => a?.imagery?.pano_url, type: "image/png" },
  thumb: { pick: (a) => a?.thumbnail_url, type: "image/jpeg" },
};

export function signAsset(setId, kind, minutes = 180) {
  const exp = Date.now() + minutes * 60_000;
  const sig = crypto.createHmac("sha256", SECRET()).update(`${setId}.${kind}.${exp}`).digest("hex").slice(0, 32);
  return `/api/set-asset?id=${encodeURIComponent(setId)}&k=${kind}&exp=${exp}&sig=${sig}`;
}

export default async function handler(req, res) {
  try {
    const { id, k, exp, sig } = req.query || {};
    const kind = KINDS[k];
    if (!id || !kind || !exp || !sig) return res.status(400).send("Bad request");
    if (Number(exp) < Date.now()) return res.status(410).send("That link has expired — reopen the set.");

    const expected = crypto.createHmac("sha256", SECRET()).update(`${id}.${k}.${exp}`).digest("hex").slice(0, 32);
    const given = Buffer.from(String(sig));
    if (given.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(expected), given)) {
      return res.status(403).send("Bad signature");
    }

    const { data: row } = await supabase.from("sets").select("world_id, status").eq("id", id).maybeSingle();
    if (!row?.world_id || row.status !== "ready") return res.status(404).send("Set not ready");

    /*
      R2 first, World Labs second.

      This route used to ask Marble for the file's address on every request,
      which was fine until Marble acquired an end date. The API stops
      answering on 2027-01-08, and since the address was never written down
      anywhere, that is the day these sets become unreachable even though the
      files survive on a CDN until February.

      api/rescue-sets.js copies them to sets/<id>/<kind> in R2. No lookup is
      needed to find a copy: the path is built from ids we already hold. So
      this tries there first, and falls back to Marble while Marble lasts,
      which also means the fallback quietly stops being used rather than
      needing to be removed on a particular morning.
    */
    const s3 = setsR2();
    if (s3) {
      const Key = r2KeyFor(id, k);
      try {
        const saved = await s3.send(new GetObjectCommand({
          Bucket: process.env.R2_BUCKET_NAME, Key,
        }));
        res.setHeader("Content-Type", saved.ContentType || kind.type);
        if (saved.ContentLength) res.setHeader("Content-Length", String(saved.ContentLength));
        res.setHeader("Cache-Control", "private, max-age=3600");
        if (req.method === "HEAD") return res.status(200).end();
        return saved.Body.pipe(res);
      } catch (err) {
        /*
          NoSuchKey is the ordinary case before a set has been rescued, so it
          falls through to Marble quietly. Anything else is a real fault and
          is logged, because the whole reason this bug survived was a failure
          that looked exactly like "not saved yet".
        */
        if (err?.name !== "NoSuchKey" && err?.$metadata?.httpStatusCode !== 404) {
          console.error("set-asset: R2 read failed", Key, err?.name, err?.message);
        }
      }
    }

    const w = await fetch(`${MARBLE}/worlds/${row.world_id}`, {
      headers: { "WLT-Api-Key": process.env.WORLDLABS_API_KEY },
    });
    const world = await w.json().catch(() => ({}));
    const url = kind.pick((world?.world ?? world)?.assets);
    if (!url) return res.status(404).send("That file isn't available");

    // A HEAD request only asks whether the file is there — answer without
    // pulling the whole thing through this function.
    if (req.method === "HEAD") {
      res.setHeader("Content-Type", kind.type);
      return res.status(200).end();
    }

    const file = await fetch(url);
    if (!file.ok || !file.body) return res.status(502).send("Couldn't fetch that file");

    res.setHeader("Content-Type", file.headers.get("content-type") || kind.type);
    const len = file.headers.get("content-length");
    if (len) res.setHeader("Content-Length", len);
    res.setHeader("Cache-Control", "private, max-age=3600");
    Readable.fromWeb(file.body).pipe(res);
  } catch (err) {
    console.error("set-asset failed:", err);
    if (!res.headersSent) res.status(500).send("Something went wrong fetching that file");
  }
}