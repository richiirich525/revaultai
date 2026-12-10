/*
  check-welcome-hold — RevaultAI

  The rule that decides whether a new account waits for its free credits.

  It exists because of the three days to 2026-12-09, when 681 accounts signed
  up against a normal two to four a day and 305 of them confirmed their own
  email in under 30 seconds. Holding the grant on those costs an operator the
  point of the exercise.

  The reason this is checked rather than trusted is the direction of the
  mistakes. A rule that is too loose costs 60 credits. A rule that is too
  tight, or that throws on a timestamp it did not expect, tells a real
  creator who just opened the generator that they have nothing, with no
  explanation, at the worst possible moment. Every case below where the
  answer is "grant" is there to protect that person.
*/

const { welcomeHold, FAST_CONFIRM_MS, HOLD_UNTIL_AGE_MS } =
  await import(new URL("../api/_welcomeHold.js", import.meta.url));

const problems = [];
let checked = 0;
const ok = (name, cond) => { checked++; if (!cond) problems.push(name); };

const NOW = Date.parse("2026-12-09T20:00:00Z");
const iso = (msBeforeNow) => new Date(NOW - msBeforeNow).toISOString();

// Signed up ten minutes ago, confirmed five seconds later. The wave.
const fast = welcomeHold(iso(10 * 60 * 1000), iso(10 * 60 * 1000 - 5000), NOW);
ok("an account that confirmed in five seconds is held", fast.held === true);
ok("and is told a wait in whole minutes", Number.isInteger(fast.minutes) && fast.minutes > 0);
ok("which is no longer than the hold itself", fast.minutes <= HOLD_UNTIL_AGE_MS / 60000);

// Same account, but it came back later. The hold is a delay, not a refusal.
const fastButOld = welcomeHold(iso(90 * 60 * 1000), iso(90 * 60 * 1000 - 5000), NOW);
ok("the same account an hour and a half later is granted", fastButOld.held === false);

// A person.
ok("an account that took four minutes to confirm is granted",
  welcomeHold(iso(10 * 60 * 1000), iso(10 * 60 * 1000 - 4 * 60 * 1000), NOW).held === false);

// Boundaries, stated explicitly so a later edit cannot move them by accident.
ok("exactly at the threshold is granted, not held",
  welcomeHold(iso(60 * 1000), iso(60 * 1000 - FAST_CONFIRM_MS), NOW).held === false);
ok("a second inside the threshold is held",
  welcomeHold(iso(60 * 1000), iso(60 * 1000 - (FAST_CONFIRM_MS - 1000)), NOW).held === true);
ok("exactly at the hold age is granted",
  welcomeHold(iso(HOLD_UNTIL_AGE_MS), iso(HOLD_UNTIL_AGE_MS - 1000), NOW).held === false);

// Failing open. Every one of these grants.
ok("a missing created_at grants", welcomeHold(null, iso(0), NOW).held === false);
ok("a missing confirmed_at grants", welcomeHold(iso(0), null, NOW).held === false);
ok("an unparseable created_at grants", welcomeHold("not a date", iso(0), NOW).held === false);
ok("an unparseable confirmed_at grants", welcomeHold(iso(0), "not a date", NOW).held === false);
ok("both missing grants", welcomeHold(undefined, undefined, NOW).held === false);
ok("a confirmation that predates the signup grants, rather than concluding anything",
  welcomeHold(iso(60 * 1000), iso(120 * 1000), NOW).held === false);

// The message must never read "in 0 minutes".
let zero = false;
for (let ageMs = 0; ageMs < HOLD_UNTIL_AGE_MS; ageMs += 37 * 1000) {
  const r = welcomeHold(iso(ageMs), iso(ageMs - 1000), NOW);
  if (r.held && !(r.minutes >= 1)) zero = true;
}
ok("no wait anywhere in the hold window rounds down to zero minutes", !zero);

if (problems.length) {
  console.error("check-welcome-hold FAILED:");
  for (const p of problems) console.error("  - not true: " + p);
  process.exit(1);
}

console.log(
  `check-welcome-hold: ${checked} properties hold. A fast confirmation waits ` +
  `${HOLD_UNTIL_AGE_MS / 60000} minutes rather than being refused, and every ` +
  `timestamp the rule cannot read grants instead of withholding.`
);
