/*
  check-gen-errors — RevaultAI

  Nothing about our standing with fal reaches a person who tried to make a
  film.

  On 2026-12-09 the fal balance was exhausted for eleven hours, and because
  humanFailure passed through any message that did not look like a transport
  error, 82 people were shown "Rejected by the generation service — User is
  locked. Reason: Exhausted balance. Top up your balance". The string that
  leaked is in the table below by name, so this exact regression cannot come
  back quietly.

  The second half matters as much. A refusal about the prompt itself has to
  survive intact: somebody whose shot was turned down for its content needs
  the provider's own words, and a check that blocked everything would make
  this file useless in the name of making it safe.
*/

const { humanFailure } = await import(new URL("../src/lib/genErrors.js", import.meta.url));

const problems = [];
let checked = 0;
const ok = (name, cond) => { checked++; if (!cond) problems.push(name); };

// Things fal can say about our account. None may reach a reader.
const OPERATIONAL = [
  "Rejected by the generation service — User is locked. Reason: Exhausted balance. Top up your balance",
  "User is locked. Reason: Exhausted balance.",
  "Exhausted balance",
  "Insufficient funds on this account",
  "insufficient credit",
  "Your account is suspended",
  "account locked",
  "Billing problem: card declined",
  "Payment required",
  "Quota exceeded for this model",
  "Invalid API key",
  "Unauthorized",
  "Forbidden",
];

// Words that must never survive into anything a reader sees, whatever the
// input was. Checked against the output rather than the input, because the
// output is the only thing anybody reads.
const NEVER_SHOWN = /(balance|locked|suspended|api key|billing|quota|top up|unauthorized|forbidden|payment required)/i;

for (const msg of OPERATIONAL) {
  const out = humanFailure(msg);
  ok(`"${msg.slice(0, 44)}" is not echoed back`, out !== msg);
  ok(`"${msg.slice(0, 44)}" leaves nothing operational in the output`, !NEVER_SHOWN.test(out));
  ok(`"${msg.slice(0, 44)}" still says the credits came back`, /credits are back/i.test(out));
}

// A refusal about the prompt is the reader's business and must survive whole.
const CONTENT = [
  "The prompt was refused: depictions of real public figures are not permitted.",
  "Your reference image could not be read. Try a JPEG under 10 MB.",
  "This model does not accept a start frame at that aspect ratio.",
];
for (const msg of CONTENT) {
  ok(`a content refusal passes through unchanged: "${msg.slice(0, 40)}"`, humanFailure(msg) === msg);
}

// The original behaviour, still intact.
ok("a bare transport line is rewritten",
  humanFailure("Unexpected status code: 422") !== "Unexpected status code: 422");
ok("a bare status code is rewritten", humanFailure("403").length > 10);
ok("an empty message still says something", humanFailure("").length > 10);
ok("null does not throw", typeof humanFailure(null) === "string");
ok("undefined does not throw", typeof humanFailure(undefined) === "string");

if (problems.length) {
  console.error("check-gen-errors FAILED:");
  for (const p of problems) console.error("  - not true: " + p);
  process.exit(1);
}

console.log(
  `check-gen-errors: ${checked} properties hold. Nothing about the fal account ` +
  `reaches a reader, and refusals about the prompt itself still pass through whole.`
);
