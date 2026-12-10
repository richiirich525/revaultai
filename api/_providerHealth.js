/*
  _providerHealth — RevaultAI

  Whether the two outside services the site depends on are answering, in a
  form the daily digest can put in an email.

  WHY THIS EXISTS

  On 2026-12-09 both providers ran out of money within hours of each other and
  nothing said so. fal's balance went at about 06:00 UTC and the generator was
  down for eleven hours; 82 people were refused and shown fal's own billing
  message. Anthropic's balance went later the same day and took twenty routes
  with it, which is every planning tool on the site. Both were found by
  somebody noticing something looked quiet and asking.

  A balance is not something to find out about from a customer.

  TWO DIFFERENT SIGNALS, AND THEY ARE NOT EQUALLY GOOD

  Anthropic is probed live: one call per model, one token each, which costs a
  fraction of a cent a day and fails the same way a real request would. It
  catches an empty balance, a revoked key and a retired model before anybody
  tries to use the site.

  fal is read backwards, out of the generations table. A pricing read would
  not catch an exhausted balance, since the metadata still serves fine when
  the account is locked, and the only call that proves fal will generate is
  one that costs money and takes minutes. So this counts what already failed
  in the last day. It tells you the generator broke; it cannot tell you it is
  about to. That is a real limitation and the digest says so rather than
  implying a clean bill of health.

  Every model string that any route sends lives in PROBE_MODELS, and
  scripts/check-provider-health.mjs fails the build if a route starts using a
  model this does not probe. A health check that tests a model nobody calls,
  while a route quietly uses a retired one, is worse than no health check.
*/

export const PROBE_MODELS = ["claude-haiku-4-5-20251001", "claude-sonnet-4-6"];

/*
  fal's own words when the account cannot pay. Matched on the stored
  error_message, which is what generate-video wrote at the time.
*/
const BALANCE_WORDS = /(exhausted balance|insufficient (?:funds|balance|credit)|top up|user is locked|account (?:is )?(?:locked|suspended))/i;

export function classifyFailure(errorMessage) {
  const text = String(errorMessage ?? "");
  if (!text.trim()) return "unknown";
  if (BALANCE_WORDS.test(text)) return "balance";
  return "other";
}

/*
  Pure. Takes the rows as the digest reads them and says what they add up to,
  so the counting can be tested without a database.
*/
export function summarizeGenerations(rows) {
  const list = Array.isArray(rows) ? rows : [];
  let completed = 0, failed = 0, balance = 0, other = 0, unknown = 0;
  for (const r of list) {
    if (r?.status === "complete") { completed++; continue; }
    if (r?.status !== "failed") continue;
    failed++;
    const kind = classifyFailure(r?.error_message);
    if (kind === "balance") balance++;
    else if (kind === "other") other++;
    else unknown++;
  }
  return { total: list.length, completed, failed, balance, other, unknown };
}

/*
  One tiny call per model. Returns a result per model rather than a single
  verdict, because a retirement takes one model and leaves the other working,
  and "the API is fine" would then be true and useless.

  fetchImpl is injectable so the check can run every failure mode without a
  network or a key.
*/
export async function probeAnthropic({ key, models = PROBE_MODELS, fetchImpl = fetch } = {}) {
  if (!key) return models.map((m) => ({ model: m, ok: false, status: 0, detail: "ANTHROPIC_API_KEY is not set" }));

  const results = [];
  for (const model of models) {
    try {
      const r = await fetchImpl("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
        body: JSON.stringify({ model, max_tokens: 1, messages: [{ role: "user", content: "hi" }] }),
      });
      if (r.ok) { results.push({ model, ok: true, status: r.status, detail: "" }); continue; }
      const body = await r.text().catch(() => "");
      results.push({ model, ok: false, status: r.status, detail: readableApiError(body, r.status) });
    } catch (err) {
      // A thrown fetch is a real outage too, and must not take the digest
      // down with it: an email that does not arrive reports nothing.
      results.push({ model, ok: false, status: 0, detail: String(err?.message ?? err).slice(0, 200) });
    }
  }
  return results;
}

/*
  The provider's message, trimmed to the sentence worth reading. This one goes
  to the owner rather than to a customer, so unlike humanFailure it keeps the
  billing detail: that is the whole point of the email.
*/
export function readableApiError(body, status) {
  try {
    const j = JSON.parse(body);
    const m = j?.error?.message ?? j?.message;
    if (m) return String(m).slice(0, 200);
  } catch { /* not JSON, fall through */ }
  const text = String(body ?? "").trim();
  return text ? text.slice(0, 200) : `HTTP ${status}`;
}
