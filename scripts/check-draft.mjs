/*
  check-draft — RevaultAI

  Proves src/lib/genDraft.js keeps a prompt across the Stripe round trip and,
  just as importantly, that it refuses to hand back anything unsafe.

  WHY THIS IS A BUILD CHECK

  The out-of-credits panel tells a buyer "your prompt is saved, so nothing is
  lost." That sentence is a promise made on a public page, and the only thing
  standing behind it is this module. If it silently stops working, the copy
  becomes a lie and nothing else in the build would notice: the page still
  renders, the box is simply empty.

  The adversarial cases matter as much as the happy one. localStorage holds
  whatever was written there by an older version of the site, by another tab,
  or by a person poking at devtools, and a restore that trusted it could put
  a retired model or a length no model accepts into the form and have the
  server reject the generation.
*/

const store = new Map();
globalThis.window = { localStorage: {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
}};

const url = new URL("../src/lib/genDraft.js", import.meta.url);
const { saveDraft, loadDraft, clearDraft } = await import(url);

const problems = [];
let checked = 0;
function ok(name, cond) {
  checked++;
  if (!cond) problems.push(name);
}

ok("an empty store reads as no draft", loadDraft() === null);

saveDraft({ prompt: "a lighthouse at dusk", model: "happywan-720", duration: 15, aspect: "21:9" });
const d = loadDraft();
ok("a draft round trips its prompt", d && d.prompt === "a lighthouse at dusk");
ok("a draft round trips model, duration and ratio",
  d && d.model === "happywan-720" && d.duration === 15 && d.aspect === "21:9");

saveDraft({ prompt: "   " });
ok("a blank prompt is not stored as a draft", loadDraft() === null);

saveDraft({ prompt: "keep me" });
clearDraft();
ok("clearDraft removes it", loadDraft() === null);

saveDraft({ prompt: "old" });
const key = [...store.keys()][0];
const aged = JSON.parse(store.get(key));
aged.at = Date.now() - 8 * 24 * 60 * 60 * 1000;
store.set(key, JSON.stringify(aged));
ok("a draft older than seven days is not restored", loadDraft() === null);
ok("and the stale row is deleted rather than left to be re-read", store.size === 0);

store.set(key, "{ not json");
ok("unparseable storage reads as no draft", loadDraft() === null);

store.set(key, JSON.stringify({ at: Date.now(), prompt: "hi", duration: "fifteen", model: 7, aspect: [] }));
const bad = loadDraft();
ok("wrong-typed fields come back null while the prompt survives",
  bad && bad.prompt === "hi" && bad.duration === null && bad.model === null && bad.aspect === null);

saveDraft({ prompt: "x".repeat(9000) });
ok("an overlong prompt is capped rather than stored whole", loadDraft().prompt.length === 8000);

// Safari in private mode, a full quota, a webview with storage off. The
// generator has to render anyway.
globalThis.window = { get localStorage() { throw new Error("storage disabled"); } };
let survived = true;
try { saveDraft({ prompt: "p" }); survived = loadDraft() === null; } catch { survived = false; }
ok("storage that throws is treated as no draft, not as an exception", survived);

if (problems.length) {
  console.error("check-draft FAILED:");
  for (const p of problems) console.error("  - not true: " + p);
  process.exit(1);
}

console.log(
  `check-draft: ${checked} properties of the generate draft hold, including ` +
  `expiry, a blank prompt, unparseable storage, wrong-typed fields and ` +
  `storage that throws.`
);
