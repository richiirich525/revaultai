/*
  check-credits-panel — RevaultAI

  The numbers the out-of-credits panel says out loud.

  Everything on that panel is arithmetic done in front of somebody who has
  just been stopped mid-shot and is deciding whether to pay: the shortfall,
  how many more shots each pack buys, which pack is the best value, which is
  the smallest one that covers the shot, and what they can still run for free.
  A wrong number there is worse than no panel.

  It is checked here rather than trusted in the component because the
  component cannot be rendered in this process, and because the two tables it
  draws from, creditPacks.js and genModels.js, both change. The pack table has
  already been publicly wrong once.
*/

const packsUrl = new URL("../src/lib/creditPacks.js", import.meta.url);
const modelsUrl = new URL("../src/lib/genModels.js", import.meta.url);
const { CREDIT_PACKS, bestValuePack, centsPerCredit, priceLabel, perCreditLabel } = await import(packsUrl);
const { GEN_MODELS, affordableTake, shortLabel, costOf, modelOf } = await import(modelsUrl);

const problems = [];
let checked = 0;
const ok = (name, cond) => { checked++; if (!cond) problems.push(name); };

// The panel's own two formulas, written once here and once in the component.
// Kept deliberately: this is the check, and a shared helper would mean the
// check and the thing it checks were the same code.
const shortfallOf = (cost, balance) => cost - balance;
const shotsAfter = (balance, pack, cost) => Math.floor((balance + pack.credits) / cost);

ok("the shortfall is what is missing, not the whole cost", shortfallOf(45, 15) === 30);

// A new account that has spent its welcome credits on one 45-second 480p clip.
const cost45 = costOf("happywan-480", 45);
ok("a 45-second HappyWan 480p clip is 45 credits", cost45 === 45);
const starter = CREDIT_PACKS.find((p) => p.key === "starter");
const creator = CREDIT_PACKS.find((p) => p.key === "creator");
const studio = CREDIT_PACKS.find((p) => p.key === "studio");
ok("all three packs are still on sale", starter && creator && studio);

ok("the starter pack buys one more 45-second clip on a 15 balance",
  shotsAfter(15, starter, cost45) === 1);
ok("the creator pack buys four", shotsAfter(15, creator, cost45) === 4);
ok("the studio pack buys eleven", shotsAfter(15, studio, cost45) === 11);
ok("the shot count never counts a shot that cannot be paid for",
  CREDIT_PACKS.every((p) => shotsAfter(15, p, cost45) * cost45 <= 15 + p.credits));

ok("the best-value pack is the cheapest per credit, not the dearest pack",
  bestValuePack().key === CREDIT_PACKS.reduce((b, p) => (centsPerCredit(p) < centsPerCredit(b) ? p : b), CREDIT_PACKS[0]).key);

// "Covers this shot" goes on the smallest pack that clears the shortfall by
// itself. With 30 missing that is the starter pack, not the one tagged best.
const coversFor = (shortfall) => CREDIT_PACKS
  .filter((p) => p.credits >= shortfall)
  .reduce((small, p) => (small === null || p.credits < small.credits ? p : small), null);
ok("a 30 credit shortfall is covered by the starter pack", coversFor(30).key === "starter");
ok("a 120 credit shortfall needs the creator pack", coversFor(120).key === "creator");
ok("a shortfall larger than every pack tags nothing", coversFor(100000) === null);

// The free way out.
const take = affordableTake("happywan-480", 15);
ok("15 credits still buy a take on the model already chosen", take && take.key === "happywan-480");
ok("and it is the longest one they fit, not the shortest", take && take.seconds === 15);
ok("what it costs is within the balance", take && take.cost <= 15);

const switched = affordableTake("happywan-1080", 10);
ok("a balance too small for the chosen model looks elsewhere", switched && switched.key !== "happywan-1080");
ok("and what it suggests is actually affordable", switched && switched.cost <= 10);

ok("a balance below the cheapest take suggests nothing", affordableTake("happywan-480", 1) === null);
ok("a zero balance suggests nothing", affordableTake("happywan-480", 0) === null);
ok("a missing balance suggests nothing", affordableTake("happywan-480", null) === null);

// Prose names a model without swallowing its tagline or an em-dash.
ok("short labels carry no em-dash",
  GEN_MODELS.every((m) => !shortLabel(m.key).includes("—")));
ok("short labels are not empty", GEN_MODELS.every((m) => shortLabel(m.key).length > 0));
ok("a short label is a prefix of the full label",
  GEN_MODELS.every((m) => modelOf(m.key).label.startsWith(shortLabel(m.key))));

// Money is rendered, never improvised.
ok("a whole-dollar pack shows no trailing zeros", priceLabel({ priceCents: 500 }) === "$5");
ok("a part-dollar pack shows cents", priceLabel({ priceCents: 750 }) === "$7.50");
ok("the per-credit line reads as cents", /¢ per credit$/.test(perCreditLabel(studio)));

if (problems.length) {
  console.error("check-credits-panel FAILED:");
  for (const p of problems) console.error("  - not true: " + p);
  process.exit(1);
}

console.log(
  `check-credits-panel: ${checked} properties of the out-of-credits panel hold, ` +
  `including the shortfall, the shots each pack buys, which pack covers the ` +
  `shot, the free take on offer, and how money is rendered.`
);
