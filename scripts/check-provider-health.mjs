/*
  check-provider-health — RevaultAI

  The thing that is supposed to notice when a provider stops answering.

  It is checked harder than most of this codebase because of what it is for.
  A health check that silently reports health is worse than none at all: it
  converts "nobody is watching" into "somebody is watching and says it is
  fine", and the second is the one you believe.

  Two properties matter more than the rest. It must not call a provider
  healthy when the provider said no, in any of the shapes a no arrives in.
  And its list of models must cover every model the site actually sends,
  because a probe that tests a model nobody calls, while a route quietly uses
  a retired one, would have reported green through the whole of 2026-12-09.
*/

import { readFileSync, readdirSync } from "node:fs";

const mod = await import(new URL("../api/_providerHealth.js", import.meta.url));
const { PROBE_MODELS, classifyFailure, summarizeGenerations, probeAnthropic, readableApiError } = mod;

const problems = [];
let checked = 0;
const ok = (name, cond) => { checked++; if (!cond) problems.push(name); };

/* ---- the model list covers what the routes actually send ---------------- */

const apiDir = new URL("../api/", import.meta.url);
const used = new Set();
for (const file of readdirSync(apiDir)) {
  if (!file.endsWith(".js")) continue;
  const src = readFileSync(new URL(file, apiDir), "utf8");
  for (const m of src.matchAll(/model:\s*"(claude[^"]+)"/g)) used.add(m[1]);
}
ok("at least one route sends a Claude model, so this check is looking at something real", used.size > 0);
for (const m of used) {
  ok(`the probe covers the model the routes send: ${m}`, PROBE_MODELS.includes(m));
}

/* ---- fal's failures, classified ----------------------------------------- */

ok("fal's own lockout message is read as a balance problem",
  classifyFailure("Rejected by the generation service — User is locked. Reason: Exhausted balance. Top up your balance") === "balance");
ok("insufficient funds is a balance problem", classifyFailure("Insufficient funds") === "balance");
ok("a content refusal is not a balance problem",
  classifyFailure("The prompt was refused: no depictions of real people") === "other");
ok("a transport line is not a balance problem", classifyFailure("Unexpected status code: 422") === "other");
ok("an empty message is unknown rather than fine", classifyFailure("") === "unknown");
ok("a null message is unknown rather than fine", classifyFailure(null) === "unknown");

const rows = [
  { status: "complete", error_message: null },
  { status: "complete", error_message: null },
  { status: "failed", error_message: "User is locked. Reason: Exhausted balance." },
  { status: "failed", error_message: "Unexpected status code: 422" },
  { status: "failed", error_message: "" },
  { status: "processing", error_message: null },
];
const sum = summarizeGenerations(rows);
ok("completed jobs are counted", sum.completed === 2);
ok("failed jobs are counted", sum.failed === 3);
ok("balance failures are separated from the rest", sum.balance === 1);
ok("other failures are counted", sum.other === 1);
ok("a failure with no message is not quietly dropped", sum.unknown === 1);
ok("a job still running is neither done nor failed", sum.completed + sum.failed === 5 && sum.total === 6);
ok("no rows at all does not throw", summarizeGenerations(null).total === 0);

/* ---- the probe, through every way a provider says no -------------------- */

const fake = (status, body) => async () => ({
  ok: status >= 200 && status < 300,
  status,
  text: async () => body,
});

ok("a missing key is reported, not treated as healthy",
  (await probeAnthropic({ key: "", models: ["m"] })).every((r) => !r.ok));

ok("a 200 is healthy",
  (await probeAnthropic({ key: "k", models: ["m"], fetchImpl: fake(200, "{}") }))[0].ok === true);

const broke = await probeAnthropic({
  key: "k", models: ["m"],
  fetchImpl: fake(400, JSON.stringify({ type: "error", error: { type: "invalid_request_error", message: "Your credit balance is too low to access the Anthropic API." } })),
});
ok("an exhausted balance is not healthy", broke[0].ok === false);
ok("and the reason is carried into the email", /credit balance is too low/i.test(broke[0].detail));

ok("a 401 is not healthy",
  (await probeAnthropic({ key: "k", models: ["m"], fetchImpl: fake(401, "{}") }))[0].ok === false);
ok("a 404, which is what a retired model gives, is not healthy",
  (await probeAnthropic({ key: "k", models: ["m"], fetchImpl: fake(404, "{}") }))[0].ok === false);
ok("a 529 overload is not healthy",
  (await probeAnthropic({ key: "k", models: ["m"], fetchImpl: fake(529, "{}") }))[0].ok === false);

const thrown = await probeAnthropic({
  key: "k", models: ["m"],
  fetchImpl: async () => { throw new Error("getaddrinfo ENOTFOUND"); },
});
ok("a fetch that throws is reported rather than taking the digest down", thrown[0].ok === false);
ok("and says what threw", /ENOTFOUND/.test(thrown[0].detail));

const mixed = await probeAnthropic({
  key: "k", models: ["good", "bad"],
  fetchImpl: async (_url, init) => {
    const body = JSON.parse(init.body);
    return body.model === "good"
      ? { ok: true, status: 200, text: async () => "{}" }
      : { ok: false, status: 404, text: async () => '{"error":{"message":"model not found"}}' };
  },
});
ok("one model failing does not hide behind another passing",
  mixed.filter((r) => r.ok).length === 1 && mixed.filter((r) => !r.ok).length === 1);

ok("a non-JSON error body still produces something readable",
  readableApiError("<html>502 Bad Gateway</html>", 502).length > 0);
ok("an empty body falls back to the status", readableApiError("", 503) === "HTTP 503");

if (problems.length) {
  console.error("check-provider-health FAILED:");
  for (const p of problems) console.error("  - not true: " + p);
  process.exit(1);
}

console.log(
  `check-provider-health: ${checked} properties hold. The probe covers all ` +
  `${used.size} model${used.size === 1 ? "" : "s"} the routes send, and no shape ` +
  `of refusal, thrown fetch or missing key is reported as healthy.`
);
