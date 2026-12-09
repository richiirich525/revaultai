import { useEffect, useRef, useState } from "react";
import { fetchProfile } from "./profiles.js";
import { planCheckoutReturn } from "./checkoutParams.js";
import { track } from "./analytics.js";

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

  THE BUG THIS FILE HAD, 2026-12-09

  All of the above sat in ONE effect, guarded by a handled ref and ending in
  "if (!user) return;" before the timers were set. Trace a real arrival:

    render 1  user is null, because auth resolves asynchronously and nothing
              waits for it. The effect runs, finds ?credits=success, sets
              handled.current = true, strips the parameter from the URL, shows
              the toast, reaches "if (!user) return" and schedules nothing.
    render 2  user arrives. The effect re-runs and exits on its first line,
              because handled.current is already true. The parameter is gone
              from the URL as well, so even without that guard there would be
              nothing left to find.

  Net effect: the re-reads never ran for anybody. Every buyer was told their
  credits were being added and then watched a stale balance until they
  reloaded the page by hand. The polling was written correctly and was simply
  unreachable, which is why no amount of reading it in isolation would show
  the fault.

  The fix is structural rather than a patched condition. Reading the URL and
  waiting for the credits are two different jobs with two different triggers:
  the first happens once, on arrival, whatever else is loaded; the second
  happens when there is a user to read a profile for. The outcome is now read
  as initial state, before the first paint, and the polling effect is gated on
  "outcome is success AND there is a user" instead of returning early when
  there is not one yet. So the late arrival of a user re-runs the gate rather
  than finding a door already closed behind it.

  planCheckoutReturn is split out into checkoutParams.js for the same reason:
  the parsing can then be tested by scripts/check-checkout.mjs without a
  renderer, and without dragging Supabase into a node process. What is left
  here is the wiring.
*/

const REREAD_MS = [1000, 3000, 6000, 15000];

export function useCheckoutReturn({ user, setProfile, notify }) {
  const tidied = useRef(false);
  const polled = useRef(false);

  /*
    One: read the URL, before the first paint rather than in an effect. The
    outcome is known the moment this component renders, so it is initial
    state. Setting it from an effect instead would mean a render with the
    banner absent followed by a render with it present, and would put a
    setState inside an effect body for no gain.
  */
  const [arrival] = useState(() => planCheckoutReturn(window.location.search));
  const [outcome, setOutcome] = useState(arrival.outcome === "success" ? "success" : null);

  // The tidying up that cannot happen during a render: rewriting the address
  // bar so a reload or a copied link does not replay the message, and the
  // toast for a cancelation.
  useEffect(() => {
    if (tidied.current || !arrival.outcome) return;
    tidied.current = true;
    track("checkout_returned", { outcome: arrival.outcome });
    window.history.replaceState({}, "", window.location.pathname + arrival.search + window.location.hash);
    if (arrival.outcome === "canceled") notify("Checkout canceled. You have not been charged.");
  }, [arrival, notify]);

  // Two: wait for the credits. Gated on a user rather than returning early
  // without one, so an arrival that beats auth still gets its re-reads.
  useEffect(() => {
    if (outcome !== "success" || !user || polled.current) return;
    polled.current = true;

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
  }, [outcome, user, setProfile]);

  return { outcome, dismiss: () => setOutcome(null) };
}
