import { createClient } from "@supabase/supabase-js";
import { S3Client, HeadObjectCommand } from "@aws-sdk/client-s3";
import { requireAdmin } from "./_requireAdmin.js";
import { r2KeyFor } from "./rescue-sets.js";

/*
  verify-sets — RevaultAI
  Asks the only question that matters about the Marble rescue:
  can the saved copies actually be READ back from the public R2 URL?

  Why this exists as a separate check.

  The rescue run reported 36 files saved across 6 sets, 0 failures. That is
  true and it is not enough. Writing to R2 and reading from R2 go through
  different things: the write used the S3 client and its credentials, while
  every read goes through R2_PUBLIC_URL, a different setting entirely. A
  bucket that accepts writes but serves nothing publicly would produce
  exactly the report that run produced.

  And until January 8 the difference is invisible. api/set-asset.js tries R2
  first and falls back to Marble, which is the right behavior and also means
  a broken R2 path shows no symptom at all: every set keeps loading, from
  Marble, right up until the morning Marble stops answering. Then six sets
  break at once, with the files sitting safely in a bucket nobody can read
  from, and no way left to fetch them again.

  So this reads them. One HEAD per object against the same public URL that
  set-asset.js uses, by the same r2KeyFor() the rescue wrote with, so a typo
  in either path shows up here rather than in three weeks.

  Read-only: HEAD asks whether a file is there and transfers no body. Nothing
  is charged, nothing is written, and it is safe to run as often as you like.
*/

const supabase = createClient(
  process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

const KIND_NAMES = ["full", "500k", "100k", "collider", "pano", "thumb"];

export default async function handler(req, res) {
  try {
    if (!(await requireAdmin(req, res, supabase))) return;

    const accountId = process.env.R2_ACCOUNT_ID;
    const Bucket = process.env.R2_BUCKET_NAME;
    if (!accountId || !Bucket) {
      /*
        Worth its own answer rather than a pile of failures. If this is unset
        then set-asset.js skips R2 entirely and serves every set from Marble,
        which looks perfectly healthy today and breaks completely on the 8th.
      */
      return res.status(200).json({
        checked: 0, problems: 1,
        summary: "R2 is not configured here, so set-asset.js cannot read the " +
                 "saved copies and is serving every set from Marble.",
        rows: [],
      });
    }

    /*
      Reads with credentials, exactly as set-asset.js does.

      The first version of this check fetched R2_PUBLIC_URL over plain HTTP,
      which is the same mistake the route itself was making, so it would have
      agreed with the bug rather than catching it. It only caught anything
      because the bucket answers 401 rather than pretending. A check has to
      ask the question the real read path asks, or it is just a second
      opinion from the same misunderstanding.
    */
    const s3 = new S3Client({
      region: "auto",
      endpoint: `https://${accountId}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: process.env.R2_ACCESS_KEY_ID,
        secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
      },
    });

    const { data: sets, error } = await supabase
      .from("sets").select("id, name, status").eq("status", "ready");
    if (error) return res.status(500).json({ error: error.message });

    const rows = [];
    const problems = [];
    let objects = 0;
    let reachable = 0;

    for (const row of sets ?? []) {
      const missing = [];
      const sizes = [];
      for (const kind of KIND_NAMES) {
        objects += 1;
        let head = null;
        try {
          head = await s3.send(new HeadObjectCommand({
            Bucket, Key: r2KeyFor(row.id, kind),
          }));
        } catch (err) {
          missing.push(`${kind} (${err?.name || err.message})`);
          continue;
        }
        /*
          An object that exists with nothing in it is still nothing: it would
          satisfy the lookup and fail the moment a viewer asked for it, so
          the length is part of the question, not a detail.
        */
        const len = Number(head.ContentLength ?? 0);
        if (!len) { missing.push(`${kind} (empty)`); continue; }
        reachable += 1;
        sizes.push(`${kind} ${Math.round(len / 1024)} KB`);
      }
      rows.push({
        set: row.name || row.id, id: row.id,
        reachable: KIND_NAMES.length - missing.length,
        of: KIND_NAMES.length,
        detail: missing.length ? `missing ${missing.join(", ")}` : sizes.join(", "),
      });
      if (missing.length) {
        problems.push(`"${row.name || row.id}" cannot serve ${missing.join(", ")}.`);
      }
    }

    const summary = !sets?.length
      ? "No sets are marked ready, so there is nothing to serve."
      : problems.length
        ? `${reachable} of ${objects} saved files can be read back. ` +
          problems.join(" ") + " Run the rescue again before January 8."
        : `All ${objects} saved files across ${sets.length} sets read back ` +
          `from R2. These sets will keep working after Marble shuts off.`;

    return res.status(200).json({
      checked: objects, reachable, problems: problems.length, summary, rows,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
