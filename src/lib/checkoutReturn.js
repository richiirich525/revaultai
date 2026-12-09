import { useEffect, useRef } from "react";
import { fetchProfile } from "./profiles.js";

/*
  checkoutReturn — RevaultAI

  What a buyer sees when Stripe sends them back.

  Both checkout URLs used to land on the marketing homepage carrying
  ?credits=success, and nothing anywhere read that parameter. So the first
  person who ever bought a pack paid thirty-two dollars, was shown the front
  page of the site, and was told nothing at all. Whatever they had been making
  when they ran out was gone too, because they came back to / rather than to
  the tool they left from.

  Two halves to fixing that. The server now sends them back to the page they
  started from, and this reads the outcome when they arrive.

  The polling is not belt and braces. Stripe redirects the browser as soon as
  the payment clears, and the credits are granted by a webhook that is a
  separate request on its own timing. The buyer can and does arrive before the
  grant has landed, so a single read of the profile here would show the old
  balance and make a successful payment look like it failed. Rather than
  guessing at the race, this re-reads a few times across fifteen seconds and
  takes whatever is there each time. No comparison against a previous balance,
  because that has its own wrong answer: when the webhook has already finished
  before the page loads, there is no increase left to observe.
*/

const PARAM = "credits";
const REREAD_MS = [1000, 3000, 6000, 15000];

export function useCheckoutReturn({ user, setProfile, notify }) {
  const handled = useRef(false);

  useEffect(() => {
    if (handled.current) return;

    const params = new URLSearchParams(window.location.search);
    const outcome = params.get(PARAM);
    if (!outcome) return;
    handled.current = true;

    // Strip it, so a reload or a copied link does not replay the message.
    params.delete(PARAM);
    const rest = params.toString();
    window.history.replaceState(
      {},
      "",
      window.location.pathname + (rest ? "?" + rest : "") + window.location.hash
    );

    if (outcome === "canceled") {
      notify("Checkout canceled. You have not been charged.");
      return;
    }
    if (outcome !== "success") return;

    notify("Payment received. Your credits are being added, this takes a few seconds.");
    if (!user) return;

    let live = true;
    const timers = REREAD_MS.map((ms) =>
      setTimeout(async () => {
        const { data } = await fetchProfile(user.id);
        if (live && data) setProfile(data);
      }, ms)
    );

    return () => {
      live = false;
      timers.forEach(clearTimeout);
    };
  }, [user, setProfile, notify]);
}
