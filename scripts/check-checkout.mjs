/*
  check-checkout — RevaultAI

  Guards the credit-purchase return, which is the one path on the site where a
  fault costs somebody money and says nothing.

  Two things are checked, and they are different in kind.

  1. planCheckoutReturn, properly. It is pure, so every case can be exercised:
     the two real outcomes, a value somebody invented in the address bar, and
     the handling of other query parameters, which must survive untouched
     because the generator and the pricing page both carry their own.

  2. The shape of the hook, by reading its source. On 2026-12-09 the polling
     that re-reads the balance was unreachable: it sat in the same effect as
     the URL read, behind a handled ref, after an "if (!user) return" that was
     always taken on the first render because auth resolves later. A pure
     function cannot catch that, and a renderer is not available here, so this
     asserts the antipattern is absent instead. It is a weaker check than the
     first and is labeled as such, but it is the difference between a bug that
     is caught and one that is found by a buyer.
*/

import { readFileSync } from "node:fs";

const { planCheckoutReturn } = await import(new URL("../src/lib/checkoutParams.js", import.meta.url));

// sessionStorage, for the pending-pack half below.
const session = new Map();
globalThis.window = { sessionStorage: {
  getItem: (k) => (session.has(k) ? session.get(k) : null),
  setItem: (k, v) => session.set(k, String(v)),
  removeItem: (k) => session.delete(k),
}};
const { rememberPack, takePack, forgetPack } = await import(new URL("../src/lib/pendingPack.js", import.meta.url));
// Read as text, not imported: this one reaches Supabase and cannot be loaded
// outside Vite. Its shape is all this needs.
const raw = readFileSync(new URL("../src/lib/checkoutReturn.js", import.meta.url), "utf8");
/*
  Comments stripped before the shape is examined. The file documents the bug
  it used to have, antipattern quoted in full, and the first run of this check
  matched that explanation and reported the fault as still present. A check
  that reads a file's prose instead of its code is a check that punishes
  writing things down.
*/
const source = raw.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/[^\n]*/g, "");

const problems = [];
let checked = 0;
function ok(name, cond) {
  checked++;
  if (!cond) problems.push(name);
}

const success = planCheckoutReturn("?credits=success");
ok("a success return is read as success", success.outcome === "success");
ok("and its parameter is taken out of the address bar", success.search === "");

ok("a canceled return is read as canceled",
  planCheckoutReturn("?credits=canceled").outcome === "canceled");

const bogus = planCheckoutReturn("?credits=whatever");
ok("a value nobody issued is not an outcome", bogus.outcome === null);
ok("but it is still stripped, so it cannot sit in the bar", bogus.search === "");

const empty = planCheckoutReturn("?credits=");
ok("an empty value is not an outcome either", empty.outcome === null);

const none = planCheckoutReturn("?utm_source=newsletter");
ok("an unrelated query has no outcome", none.outcome === null);
ok("and is handed back unchanged", none.search === "?utm_source=newsletter");

ok("no query at all is safe", planCheckoutReturn("").outcome === null);
ok("and so is undefined", planCheckoutReturn(undefined).outcome === null);

const mixed = planCheckoutReturn("?a=1&credits=success&b=2");
ok("other parameters survive a success return", mixed.search === "?a=1&b=2");
ok("and the outcome is still read", mixed.outcome === "success");

// The source-shape guard. See note 2 above.
ok("the polling is not behind an early return on a missing user",
  !/if \(!user\) return;/.test(source));
ok("the polling gate names both the outcome and the user",
  /outcome !== "success" \|\| !user/.test(source));

/*
  The other half of the round trip: the pack somebody chose before they were
  asked to make an account. Its one dangerous property is that it must not
  resume twice, because a second resume sends a person to a payment page for
  a decision they already acted on.
*/
rememberPack("creator");
ok("a chosen pack is remembered", takePack() === "creator");
ok("and reading it forgets it, so a resume cannot happen twice", takePack() === null);

rememberPack("studio");
forgetPack();
ok("forgetPack drops it", takePack() === null);

rememberPack("");
ok("an empty pack key is not remembered", takePack() === null);
rememberPack(null);
ok("a missing pack key is not remembered", takePack() === null);

rememberPack("starter");
const pkey = [...session.keys()][0];
const stale = JSON.parse(session.get(pkey));
stale.at = Date.now() - 31 * 60 * 1000;
session.set(pkey, JSON.stringify(stale));
ok("a pack chosen over half an hour ago does not resume", takePack() === null);

session.set(pkey, "{ not json");
ok("unparseable storage does not resume", takePack() === null);

globalThis.window = { get sessionStorage() { throw new Error("storage disabled"); } };
let held = true;
try { rememberPack("creator"); held = takePack() === null; } catch { held = false; }
ok("storage that throws does not throw out of the purchase flow", held);

if (problems.length) {
  console.error("check-checkout FAILED:");
  for (const p of problems) console.error("  - not true: " + p);
  process.exit(1);
}

console.log(
  `check-checkout: ${checked} properties of the credit purchase round trip hold, ` +
  `including invented outcome values, unrelated query parameters surviving, the ` +
  `balance re-reads not sitting behind a missing user, and a pending pack ` +
  `resuming at most once.`
);
