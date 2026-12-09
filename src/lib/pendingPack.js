/*
  pendingPack — RevaultAI

  Remembers which credit pack somebody was trying to buy when they were asked
  to make an account first.

  WHY

  On the pricing page a signed-out visitor pressed a pack and got the auth
  modal. Signing up worked, and then they were looking at the pricing page
  again with nothing having happened, having to find the pack they had already
  chosen and press it a second time. The intent was a click old and we threw
  it away.

  SESSION STORAGE, NOT LOCAL

  It dies with the tab, which is what this wants. The pack is only worth
  resuming in the few seconds between pressing it and finishing sign-in. A
  confirmation email opens a new tab and will not carry it, which is correct:
  somebody returning later should not be sent to a payment page for a decision
  they made in another sitting.

  The half-hour expiry covers the rest: a tab left open over lunch does not
  resume into Stripe when its owner comes back.
*/

const KEY = "revaultai.pendingPack.v1";
const MAX_AGE_MS = 30 * 60 * 1000;

export function rememberPack(packKey) {
  try {
    if (typeof packKey !== "string" || !packKey) return;
    window.sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), pack: packKey }));
  } catch { /* storage unavailable: they press the pack again, nothing breaks */ }
}

/*
  Returns the pack key once and forgets it, so a resume can never happen
  twice. Reading and clearing are deliberately the same call: a caller that
  had to remember to clear afterwards would eventually not, and the failure
  mode of that is a person sent to checkout again on their next visit.
*/
export function takePack() {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    window.sessionStorage.removeItem(KEY);
    if (!raw) return null;
    const d = JSON.parse(raw);
    if (!d || typeof d.pack !== "string" || !d.pack) return null;
    if (!Number.isFinite(d.at) || Date.now() - d.at > MAX_AGE_MS) return null;
    return d.pack;
  } catch { return null; }
}

export function forgetPack() {
  try { window.sessionStorage.removeItem(KEY); } catch { /* nothing to do */ }
}
