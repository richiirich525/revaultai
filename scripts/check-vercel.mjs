#!/usr/bin/env node
/*
  check-vercel — RevaultAI

  vercel.json is the one file in this repo that `npm run build` never looks
  at. Vite does not read it, the eleven other checks do not read it, and the
  first thing that validates it is Vercel, after a push, by failing the
  deployment.

  This exists because of one bug. A redirect was given a "comment" property
  to explain why it was there — JSON has no comments, so the explanation
  went in as a key. The local build passed. Vercel answered "redirects[1]
  should NOT have additional property `comment`" and refused, and because
  the bad file stayed on main, the next push failed too. Two deployments
  lost to a key that could not have survived the first second of a schema
  check.

  So: a schema check, before the push rather than after.

    1. The file is valid JSON at all.
    2. Every redirect and rewrite uses only properties Vercel accepts.
    3. Every one has the properties it needs.
    4. Every rewrite destination that points at a local path points at
       something this repo can actually serve.
    5. Every route in App.jsx that carries an id in its path has a rewrite
       to index.html. Without one Vercel looks for a static file, does not
       find it, and serves 404.html — the app never runs and the router
       never sees the path. /casting/<id> shipped like that and every
       casting call 404'd; so did /receipt/<id>, which is the shareable
       link the whole receipt feature is built on. Both passed check-links,
       because the three wiring points inside the app were all correct. The
       page was never reached to use them.

    6. Every "functions" entry names a route file that exists, and sets
       only properties Vercel accepts within the limits it allows. A
       maxDuration above the plan ceiling, or on a path matching no file,
       is refused at deploy time the same way the stray key was.

    7. Every "crons" entry points at an api route that exists and carries a
       five-field schedule. Added when the daily digest was scheduled, after
       noticing this check reported on redirects, rewrites and functions and
       said nothing whatever about crons — so a cron aimed at a deleted route,
       or carrying a six-field schedule Vercel refuses, would have passed here
       and then simply never run. A scheduled job that silently does not fire
       is the worst failure of the lot: nothing errors, no email arrives, and
       the absence looks exactly like a quiet day.

  Run by `npm run build`. Exits non-zero naming the offending entry.
*/

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const problems = [];

let config;
const raw = fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8");
try {
  config = JSON.parse(raw);
} catch (err) {
  console.error("check-vercel FAILED:\n  - vercel.json is not valid JSON: " + err.message);
  process.exit(1);
}

// Taken from Vercel's configuration schema. Anything outside these is
// rejected at deploy time, whatever it is and however well-meant.
const SHAPES = {
  redirects: { required: ["source", "destination"], optional: ["permanent", "statusCode", "has", "missing"] },
  rewrites: { required: ["source", "destination"], optional: ["has", "missing"] },
  headers: { required: ["source", "headers"], optional: ["has", "missing"] },
};

for (const [key, shape] of Object.entries(SHAPES)) {
  const list = config[key];
  if (list === undefined) continue;
  if (!Array.isArray(list)) {
    problems.push(`"${key}" should be an array`);
    continue;
  }
  const allowed = new Set([...shape.required, ...shape.optional]);
  list.forEach((entry, i) => {
    const where = `${key}[${i}]`;
    if (entry === null || typeof entry !== "object") {
      problems.push(`${where} should be an object`);
      return;
    }
    for (const prop of Object.keys(entry)) {
      if (!allowed.has(prop)) {
        problems.push(`${where} has a property Vercel does not allow: "${prop}" (allowed: ${[...allowed].join(", ")})`);
      }
    }
    for (const prop of shape.required) {
      if (!(prop in entry)) problems.push(`${where} is missing "${prop}"`);
    }
  });
}

/*
  Routes that carry an id — /film/<id>, /casting/<id> — exist only inside
  the app's own router. Vercel knows nothing about them, so unless a rewrite
  hands the request to index.html, the app is never loaded to do the
  routing. Prerendering hides this for content that exists at build time and
  not for anything made afterwards, which is the worst way for a bug to
  behave: the feature works when you test it with old data and fails for
  every real user.
*/
const APP = path.join(ROOT, "src", "App.jsx");
if (fs.existsSync(APP)) {
  const app = fs.readFileSync(APP, "utf8");
  const prefixes = [...new Set([...app.matchAll(/path\.startsWith\("(\/[a-z-]+\/)"\)/g)].map((m) => m[1]))];
  const sources = (config.rewrites ?? []).map((r) => String(r?.source ?? ""));
  for (const prefix of prefixes) {
    if (!sources.some((src) => src.startsWith(prefix))) {
      problems.push(
        `src/App.jsx routes "${prefix}<id>" but vercel.json has no rewrite for it — ` +
          `Vercel would serve 404.html and the app would never run. ` +
          `Add { "source": "${prefix}(.*)", "destination": "/index.html" }`,
      );
    }
  }
}

/*
  The "functions" block is per-route configuration, and it is a map rather
  than an array, so the loop above never sees it. A key naming no file is
  "The pattern doesn't match any Serverless Functions" at deploy time, and a
  maxDuration over the plan ceiling is refused outright — both of them the
  same class of failure as the stray "comment" key, caught here instead.
*/
const FUNCTION_PROPS = new Set(["maxDuration", "memory", "runtime", "includeFiles", "excludeFiles"]);
const MAX_DURATION_CEILING = 300;   // Vercel Pro. Hobby is 60.

const functions = config.functions;
if (functions !== undefined) {
  if (functions === null || typeof functions !== "object" || Array.isArray(functions)) {
    problems.push('"functions" should be an object keyed by route path');
  } else {
    for (const [pattern, entry] of Object.entries(functions)) {
      const where = `functions["${pattern}"]`;
      if (pattern.startsWith("/")) {
        problems.push(`${where} starts with "/" — Vercel expects a path relative to the project root, like "api/thing.js"`);
      }
      // No globbing used here, so the key is a plain path and must exist.
      if (!/[*?[\]]/.test(pattern) && !fs.existsSync(path.join(ROOT, pattern))) {
        problems.push(`${where} matches no file in this repo`);
      }
      if (entry === null || typeof entry !== "object" || Array.isArray(entry)) {
        problems.push(`${where} should be an object`);
        continue;
      }
      for (const prop of Object.keys(entry)) {
        if (!FUNCTION_PROPS.has(prop)) {
          problems.push(`${where} has a property Vercel does not allow: "${prop}" (allowed: ${[...FUNCTION_PROPS].join(", ")})`);
        }
      }
      if ("maxDuration" in entry) {
        const d = entry.maxDuration;
        if (!Number.isInteger(d) || d < 1 || d > MAX_DURATION_CEILING) {
          problems.push(`${where} maxDuration is ${JSON.stringify(d)} — it must be a whole number of seconds between 1 and ${MAX_DURATION_CEILING}`);
        }
      }
    }
  }
}

/*
  A rewrite that sends traffic to a file is a promise that the file exists.
  Only local paths are checked: an external destination is somebody else's
  to serve, and /api/... is a function rather than a file on disk.
*/
for (const [i, r] of (config.rewrites ?? []).entries()) {
  const dest = String(r?.destination ?? "");
  if (!dest.startsWith("/") || dest.startsWith("/api/")) continue;
  const target = dest.replace(/^\//, "").split("?")[0];
  const inPublic = fs.existsSync(path.join(ROOT, "public", target));
  const isIndex = target === "index.html";   // written by vite into dist
  if (!inPublic && !isIndex) {
    problems.push(`rewrites[${i}] sends traffic to "${dest}", which is neither in public/ nor the built index.html`);
  }
}

/*
  Crons. Vercel wants a five-field schedule and a path it can reach. The path
  is matched to a file the same way functions are, because "/api/daily-digest"
  must be served by api/daily-digest.js and nothing else creates that route.
*/
for (const [i, entry] of (config.crons ?? []).entries()) {
  for (const prop of Object.keys(entry)) {
    if (prop !== "path" && prop !== "schedule") {
      problems.push(`crons[${i}] has a property Vercel does not accept: "${prop}"`);
    }
  }
  if (typeof entry.path !== "string" || !entry.path.startsWith("/")) {
    problems.push(`crons[${i}] needs a path beginning with /`);
    continue;
  }
  const target = entry.path.replace(/^\//, "");
  const hit = [".js", ".ts", ".mjs"].some((ext) => fs.existsSync(path.join(ROOT, target + ext)));
  if (!hit) {
    problems.push(`crons[${i}] points at "${entry.path}", which no api route file serves`);
  }
  const fields = String(entry.schedule ?? "").trim().split(/\s+/);
  if (fields.length !== 5) {
    problems.push(
      `crons[${i}] schedule "${entry.schedule}" has ${fields.length} fields; Vercel takes exactly 5`,
    );
  }
}

if (problems.length) {
  console.error("check-vercel FAILED:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}

const counts = Object.keys(SHAPES)
  .map((k) => `${(config[k] ?? []).length} ${k}`)
  .join(", ");
const fnCount = Object.keys(config.functions ?? {}).length;
const idRoutes = fs.existsSync(APP)
  ? new Set([...fs.readFileSync(APP, "utf8").matchAll(/path\.startsWith\("(\/[a-z-]+\/)"\)/g)].map((m) => m[1])).size
  : 0;
console.log(
  `check-vercel: ${counts}, ${fnCount} configured functions, ${(config.crons ?? []).length} crons — every entry uses properties Vercel accepts, ` +
    `and all ${idRoutes} id-carrying routes can reach the app.`,
);
