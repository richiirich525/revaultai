import { createClient } from "@supabase/supabase-js";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import { requireAdmin } from "./_requireAdmin.js";

/*
  rescue-sets — RevaultAI

  Copies every Marble world this site has ever made into R2, once, before the
  Marble API is switched off.

  WHY THERE IS A DEADLINE, AND WHY IT IS EARLIER THAN IT LOOKS

  World Labs retires Marble and the Marble API on 2027-01-08. The generated
  files themselves stay on their CDN until 2027-02-28, which reads like ten
  weeks of grace. It is not.

  set-asset.js never stored a file URL. It holds a world_id and calls
  GET /worlds/{id} on every request to find out where the files are. So the
  moment the API stops answering, on January 8, those addresses become
  undiscoverable, and the files sit on a CDN for another seven weeks at
  locations nothing in this codebase can name.

  The real deadline is January 8.

  WHAT IT DOES

  For every set with status 'ready', it reads the world once, downloads each
  asset, and writes it to R2 at sets/<set id>/<kind>. No new column: the path
  is derived from ids this codebase already has, so set-asset.js can look for
  the copy without being told where it is. That keeps this a two-file change
  and avoids a migration for six rows.

  Safe to run twice. Overwriting a copy with an identical copy costs a few
  seconds and is the behaviour you want if the first run half-finished.

  Admin only. It spends no credits and changes no row.
*/

const MARBLE = "https://api.worldlabs.ai/marble/v1";

// The same asset map set-asset.js serves, so the two cannot disagree about
// what a set is made of.
const KINDS = {
  full: { pick: (a) => a?.splats?.spz_urls?.full_res, type: "application/octet-stream" },
  "500k": { pick: (a) => a?.splats?.spz_urls?.["500k"], type: "application/octet-stream" },
  "100k": { pick: (a) => a?.splats?.spz_urls?.["100k"], type: "application/octet-stream" },
  collider: { pick: (a) => a?.mesh?.collider_mesh_url, type: "model/gltf-binary" },
  pano: { pick: (a) => a?.imagery?.pano_url, type: "image/png" },
  thumb: { pick: (a) => a?.thumbnail_url, type: "image/jpeg" },
};

export const r2KeyFor = (setId, kind) => `sets/${setId}/${kind}`;

export const config = { maxDuration: 300 };

export default async function handler(req, res) {
  const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);
  if (!(await requireAdmin(req, res, supabase))) return;

  const bucket = process.env.R2_BUCKET_NAME;
  const accountId = process.env.R2_ACCOUNT_ID;
  if (!bucket || !accountId || !process.env.WORLDLABS_API_KEY) {
    return res.status(500).json({ error: "R2 or World Labs is not configured here." });
  }

  const s3 = new S3Client({
    region: "auto",
    endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
  });

  const report = [];
  try {
    const { data: sets } = await supabase
      .from("sets").select("id, name, world_id, status").eq("status", "ready");

    for (const row of sets ?? []) {
      const entry = { id: row.id, name: row.name, saved: [], missing: [], failed: [] };
      if (!row.world_id) { entry.failed.push("no world_id recorded"); report.push(entry); continue; }

      const w = await fetch(`${MARBLE}/worlds/${row.world_id}`, {
        headers: { "WLT-Api-Key": process.env.WORLDLABS_API_KEY },
      });
      if (!w.ok) {
        entry.failed.push(`World Labs answered ${w.status}`);
        report.push(entry);
        continue;
      }
      const world = await w.json().catch(() => ({}));
      const assets = (world?.world ?? world)?.assets;

      for (const [kind, spec] of Object.entries(KINDS)) {
        const url = spec.pick(assets);
        if (!url) { entry.missing.push(kind); continue; }
        try {
          const file = await fetch(url);
          if (!file.ok) { entry.failed.push(`${kind}: HTTP ${file.status}`); continue; }
          const body = Buffer.from(await file.arrayBuffer());
          await s3.send(new PutObjectCommand({
            Bucket: bucket,
            Key: r2KeyFor(row.id, kind),
            Body: body,
            ContentType: file.headers.get("content-type") || spec.type,
          }));
          entry.saved.push(`${kind} (${Math.round(body.length / 1024)} KB)`);
        } catch (err) {
          entry.failed.push(`${kind}: ${String(err.message).slice(0, 120)}`);
        }
      }
      report.push(entry);
    }

    const savedCount = report.reduce((n, r) => n + r.saved.length, 0);
    const failedCount = report.reduce((n, r) => n + r.failed.length, 0);
    return res.status(200).json({
      sets: report.length,
      files_saved: savedCount,
      failures: failedCount,
      deadline: "The Marble API stops answering 2027-01-08. After that these files cannot be located.",
      report,
    });
  } catch (err) {
    console.error("[rescue-sets]", err);
    return res.status(500).json({ error: "Rescue failed", saved_so_far: report });
  }
}
