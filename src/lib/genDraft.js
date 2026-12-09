/*
  genDraft — RevaultAI

  Keeps what someone has written on /generate across a full page navigation.

  WHY THIS EXISTS

  Buying credits means leaving the site. Stripe Checkout is a navigation, not
  a modal, so the browser tears down the React tree and builds a fresh one on
  the way back. Everything on the generator lived in component state, which
  means the prompt someone spent ten minutes on was gone the moment they went
  to pay for the credits to run it. The out-of-credits panel tells them their
  prompt is saved. This is what makes that sentence true.

  It also covers the ordinary cases: a reload, a stray back button, a laptop
  that slept and dropped the tab.

  WHAT IS KEPT, AND WHAT IS NOT

  The four fields someone types or chooses: prompt, model, duration, aspect
  ratio. Not the uploaded frames, the vault cast, or the spec and coverage
  refs. Those are either large, or ids that may have been deleted while the
  draft sat in storage, and restoring a reference to something that no longer
  exists is worse than restoring nothing. A prompt is text and cannot go bad.

  A draft expires after seven days. Someone returning to the generator a
  month later is starting something new, and having a forgotten prompt appear
  in the box is a small unpleasant surprise rather than a help.

  Storage can throw: Safari in private mode, a full quota, an embedded
  webview with storage disabled. Every call here is wrapped, and a failure
  means no draft rather than a broken page.
*/

const KEY = "revaultai.generate.draft.v1";
const MAX_AGE_MS = 7 * 24 * 60 * 60 * 1000;
const MAX_PROMPT = 8000;

export function saveDraft(draft) {
  try {
    const prompt = typeof draft?.prompt === "string" ? draft.prompt.slice(0, MAX_PROMPT) : "";
    // An empty prompt is not a draft. Storing one would mean a cleared box
    // survives a reload as a cleared box, which is the same as no draft, at
    // the cost of a write on every keystroke that deletes a character.
    if (!prompt.trim()) { clearDraft(); return; }
    window.localStorage.setItem(KEY, JSON.stringify({
      at: Date.now(),
      prompt,
      model: typeof draft?.model === "string" ? draft.model : null,
      duration: Number.isFinite(draft?.duration) ? draft.duration : null,
      aspect: typeof draft?.aspect === "string" ? draft.aspect : null,
    }));
  } catch { /* storage unavailable: the draft is simply not kept */ }
}

/*
  Returns a draft or null. Never throws, and never returns a partly-read
  object: anything unparseable, too old, or without usable prompt text is
  treated as absent, because a caller that has to validate the result would
  be the second place these rules are written.
*/
export function loadDraft() {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || typeof d !== "object") return null;
    if (typeof d.prompt !== "string" || !d.prompt.trim()) return null;
    if (!Number.isFinite(d.at) || Date.now() - d.at > MAX_AGE_MS) { clearDraft(); return null; }
    return {
      prompt: d.prompt.slice(0, MAX_PROMPT),
      model: typeof d.model === "string" ? d.model : null,
      duration: Number.isFinite(d.duration) ? d.duration : null,
      aspect: typeof d.aspect === "string" ? d.aspect : null,
    };
  } catch { return null; }
}

export function clearDraft() {
  try { window.localStorage.removeItem(KEY); } catch { /* nothing to do */ }
}
