/*
  checkoutParams — RevaultAI

  Reading the outcome Stripe puts in the address bar when it sends a buyer
  back. Separate from checkoutReturn.js, which holds the React hook, for one
  reason: that file reaches Supabase through profiles.js, and anything that
  imports Supabase cannot be loaded outside Vite because it reads
  import.meta.env at module scope. So the decision this file makes could not
  be tested where it sat. Here it has no imports at all and
  scripts/check-checkout.mjs exercises every case.
*/

const PARAM = "credits";

/*
  Returns the outcome and the search string with our parameter taken out,
  leaving every other parameter in place and in order, because both the
  generator and the pricing page carry their own and a buyer should not lose
  them on the way back.

  Anything other than success or canceled is no outcome. The value arrives in
  a URL, and a URL can say anything.
*/
export function planCheckoutReturn(search) {
  const params = new URLSearchParams(search || "");
  const raw = params.get(PARAM);
  if (raw === null) return { outcome: null, search: search || "" };
  params.delete(PARAM);
  const rest = params.toString();
  const outcome = raw === "success" || raw === "canceled" ? raw : null;
  return { outcome, search: rest ? "?" + rest : "" };
}
