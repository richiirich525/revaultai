/*
  authErrors — RevaultAI

  What a person should read when signing up or signing in fails.

  Supabase hands back the auth service's own wording, and until now that went
  straight onto the screen. Two of those strings are now things a real person
  will actually see, and neither of them is English:

    "email rate limit exceeded"
      The project's hourly confirmation-email cap. Nothing to do with the
      person's address or password. On a busy day this is the message a real
      signup gets, which is the worst possible moment to say nothing useful.

    "Database error saving new user"
      What Postgres gives back when a trigger on auth.users raises. Today that
      is almost always the blocked-domain list doing its job, so the reader is
      usually a spam signup and does not deserve detail. But it is also what a
      genuine person would see if the profile trigger ever broke, so the line
      has to carry a way to reach us.

  Same rule as genErrors: no guessing at causes we do not have. Anything that
  is not on this list passes through as written, because Supabase's other
  messages ("Invalid login credentials", "User already registered") are
  already readable and already correct.
*/

const SUPPORT = "rich@revaultai.com";

const KNOWN = [
  {
    match: /email rate limit exceeded|over_email_send_rate_limit/i,
    text: "We are sending more confirmation emails than usual right now. Wait a minute and try again, and it should go through.",
  },
  {
    match: /database error saving new user|email domain not accepted/i,
    text: `We could not create an account with that email address. If that looks wrong to you, email ${SUPPORT} and we will sort it out.`,
  },
  {
    // Supabase's wording when the token is missing, spent or rejected by
    // Cloudflare. "captcha protection: request disallowed" means nothing to
    // a person trying to sign in.
    match: /captcha/i,
    text: "The verification step did not go through. Reload the page and try again, and if you use an ad blocker, allow challenges.cloudflare.com.",
  },
  {
    match: /rate limit/i,
    text: "Too many attempts in a short space of time. Wait a minute and try again.",
  },
];

export function humanAuthError(msg) {
  const text = String(msg ?? "").trim();
  if (!text) return `Something went wrong. Try again, or email ${SUPPORT} if it keeps happening.`;
  const hit = KNOWN.find((k) => k.match.test(text));
  return hit ? hit.text : text;
}
