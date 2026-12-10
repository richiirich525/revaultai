/*
  _welcomeHold — RevaultAI

  Decides whether a new account's welcome credits wait a while.

  Separate from claim-welcome-credits.js so the rule can be tested. That file
  pulls in the Supabase client and does its work inside a request handler, so
  the arithmetic that decides whether a real person gets their free credits
  could not be exercised where it sat. Here it is a pure function and
  scripts/check-welcome.mjs runs every edge of it.

  THE RULE

  An account that confirmed its own email faster than a person can open their
  mail has its grant held until the account is an hour old. It is a delay, not
  a refusal: see the long note in claim-welcome-credits.js for why that
  distinction is the whole point.

  FAILS OPEN on anything it cannot read. A missing or unparseable timestamp,
  or a confirmation that appears to predate the signup, all grant.
*/

// Faster than a person can open their mail and click a link.
export const FAST_CONFIRM_MS = 30 * 1000;

// How old such an account must be before the grant goes through anyway.
export const HOLD_UNTIL_AGE_MS = 60 * 60 * 1000;

/*
  Returns { held: false } or { held: true, minutes } where minutes is how long
  is left to wait, never less than 1, so no message ever says "in 0 minutes".
*/
export function welcomeHold(createdAtIso, confirmedAtIso, now = Date.now()) {
  const createdAt = Date.parse(createdAtIso ?? "");
  const confirmedAt = Date.parse(confirmedAtIso ?? "");
  if (!Number.isFinite(createdAt) || !Number.isFinite(confirmedAt)) return { held: false };

  const confirmTook = confirmedAt - createdAt;
  // A negative gap means the clocks disagree, not that somebody confirmed
  // before signing up. Nothing to conclude from it, so grant.
  if (confirmTook < 0 || confirmTook >= FAST_CONFIRM_MS) return { held: false };

  const accountAge = now - createdAt;
  if (accountAge >= HOLD_UNTIL_AGE_MS) return { held: false };

  return { held: true, minutes: Math.max(1, Math.ceil((HOLD_UNTIL_AGE_MS - accountAge) / 60000)) };
}
