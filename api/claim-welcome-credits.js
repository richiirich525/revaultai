import { createClient } from "@supabase/supabase-js";
import { welcomeHold } from "./_welcomeHold.js";


/*
  claim-welcome-credits — RevaultAI

  Hands a new account its welcome credits the first time it opens the
  generator, rather than at signup.

  WHY NOT AT SIGNUP, WHICH IS WHERE IT WAS

  Roughly 86 percent of signups never generate. They were each being given 60
  credits that sat on the books forever, and every spam account in the waves of
  2026-12-08 collected the same 60 for doing nothing. Granting at the moment of
  intent costs exactly the same for a real creator and nothing for anybody else.

  WHY IT CANNOT BE DOUBLE CLAIMED

  Three independent guards, in increasing order of how much I trust them:

    1. This route refuses anyone with a balance already.
    2. It refuses anyone whose account carries a welcome row.
    3. A partial unique index on credit_transactions refuses a second welcome
       row outright, so a race between two tabs ends with one grant and a
       23505 rather than 120 credits.

  The third is the one that actually holds. The first two are there so the
  ordinary path answers cleanly instead of throwing.

  CONFIRMED ACCOUNTS ONLY, which costs nothing: an unconfirmed account has no
  session, so it cannot reach this route anyway. It is stated here so that
  stays true if the session rules ever change.

  HELD ON A SUSPICIOUSLY FAST CONFIRMATION, added 2026-12-09

  Across the three days to 2026-12-09 the site took 681 signups against a
  normal rate of two to four a day. 305 of them confirmed their own email in
  under 30 seconds, and 94 percent of all generation in that window came from
  accounts that confirmed inside two minutes. A person has to leave the page,
  open their mail, find the message and click it. They do not do it in
  25 seconds, and they certainly do not do it 305 times.

  So a confirmation faster than FAST_CONFIRM_MS holds the grant rather than
  refusing it. The distinction matters. A refusal punishes the handful of real
  people who had their inbox open in the next tab and were genuinely quick. A
  hold costs them an hour and costs an operator the entire economic point of
  the exercise, because the credits are not there at the moment the script
  runs and the script is long gone by the time they are.

  The account is not blocked, limited, or marked in any way. It can sign in,
  look around, and buy credits. The only thing that waits is the free 60.

  FAILS OPEN. If either timestamp is missing or unparseable the grant goes
  ahead, because the cost of getting this wrong in that direction is 60
  credits and the cost in the other direction is a real creator who opened
  the generator and was given nothing with no explanation.
*/

/*
  Paused 2026-12-15. See src/lib/genModels.js for why; this is the half that
  actually spends money, so it returns before any read or write.
  check-welcome.mjs fails the build if this and WELCOME_GRANT_OPEN disagree.
*/
const GRANT_OPEN = false;

const WELCOME = 60;

export default async function handler(req, res) {
  if (!GRANT_OPEN) {
    /*
      Answered as an ordinary "nothing to grant" rather than an error: the
      generator calls this on every open, and a new account with no grant is
      now the normal case, not a fault.
    */
    return res.status(200).json({ granted: false, reason: "paused" });
  }

  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const supabase = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  try {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    const { data: auth } = await supabase.auth.getUser(token);
    const user = auth?.user;
    if (!user) return res.status(401).json({ error: "Not signed in" });
    if (!(user.confirmed_at || user.email_confirmed_at)) {
      return res.status(200).json({ granted: false, reason: "unconfirmed" });
    }

    const hold = welcomeHold(user.created_at, user.email_confirmed_at ?? user.confirmed_at);
    if (hold.held) {
      return res.status(200).json({ granted: false, reason: "held", minutes: hold.minutes });
    }

    const { data: profile } = await supabase
      .from("profiles").select("credits").eq("id", user.id).maybeSingle();
    if (!profile) return res.status(200).json({ granted: false, reason: "no profile" });
    if ((profile.credits ?? 0) > 0) {
      return res.status(200).json({ granted: false, credits: profile.credits, reason: "already has credits" });
    }

    const { data: already } = await supabase
      .from("credit_transactions").select("id")
      .eq("user_id", user.id).eq("reason", "welcome").limit(1).maybeSingle();
    if (already) {
      return res.status(200).json({ granted: false, credits: profile.credits ?? 0, reason: "already granted" });
    }

    const { error } = await supabase.rpc("add_credits", {
      p_user_id: user.id,
      p_amount: WELCOME,
      p_reason: "welcome",
      p_session_id: null,
    });

    if (error) {
      // The index did its job against a second tab. Not a failure: the grant
      // this person is owed exists, it simply was not this request that made it.
      if (error.code === "23505") {
        const { data: now } = await supabase
          .from("profiles").select("credits").eq("id", user.id).maybeSingle();
        return res.status(200).json({ granted: false, credits: now?.credits ?? 0, reason: "already granted" });
      }
      console.error("[claim-welcome-credits]", user.id, error);
      return res.status(500).json({ error: "Could not add your credits. Please reload." });
    }

    const { data: after } = await supabase
      .from("profiles").select("credits").eq("id", user.id).maybeSingle();

    return res.status(200).json({ granted: true, credits: after?.credits ?? WELCOME });
  } catch (err) {
    console.error("[claim-welcome-credits]", err);
    return res.status(500).json({ error: "Could not add your credits. Please reload." });
  }
}
