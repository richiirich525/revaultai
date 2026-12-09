import { createClient } from "@supabase/supabase-js";

/*
  festival-vote — RevaultAI Festivals

  The only way a vote reaches the database. The festival tables carry no
  insert policy for signed-in users, so a browser cannot write one directly
  even with a valid token. That is deliberate: the IP and user agent have to
  be recorded with the vote, and only the server can see them.

  WHAT IS CHECKED WHERE, AND WHY IT IS SPLIT

  Here:    who is asking, how fast they are asking, and whether a vote they
           already cast may be changed.
  Trigger: the festival exists, voting is open, the window is current, the
           account is confirmed, and the film is a finalist of that festival.
  Index:   one vote per account, under whichever of the two rules applies.

  The trigger and the index are the ones that matter. Anything enforced only
  here could be skipped by a request that never came through this file, and
  while there is no such route today, the point of putting a rule in the
  database is that it holds whether or not I was right about that.

  ABOUT THE RATE LIMITS

  The per-IP number is deliberately enormous. A full house on one wifi, all
  scanning the same QR code as the lights come up, shares one address, and a
  limit tuned for a lone attacker would turn away the entire room. The same
  is true of a school: a class or an assembly signs in from a single address.
  It was 120 until 2026-12-09, which was lower than the two hundred people
  the paragraph above it described. The figure now assumes a 500 seat house
  where everyone votes inside the same minute and some of them tap twice.

  So the IP cap only exists to stop a machine hammering the endpoint, and the
  real protection is per account: an account gets one vote, which the index
  enforces, and ten attempts a minute, which is far more than a person
  tapping a button needs and far less than a script wants. Raising this does
  not widen the ballot, because the one-vote-per-account index is what makes
  a vote unique, and it holds whatever the IP count says.
*/

const PER_USER_PER_MINUTE = 10;
const PER_IP_PER_MINUTE = 1200;

function callerIp(req) {
  const fwd = req.headers["x-forwarded-for"];
  if (typeof fwd === "string" && fwd) return fwd.split(",")[0].trim().slice(0, 64);
  return (req.headers["x-real-ip"] || "").toString().slice(0, 64) || null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });

  const supabase = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const ip = callerIp(req);
  const agent = (req.headers["user-agent"] || "").toString().slice(0, 400);

  let festivalId = null;
  let userId = null;
  let finalistId = null;

  async function log(outcome) {
    // Best effort. A vote that counted must never fail because its audit row
    // did not write.
    try {
      await supabase.from("festival_vote_log").insert({
        festival_id: festivalId, user_id: userId, finalist_id: finalistId,
        ip, user_agent: agent, outcome,
      });
    } catch { /* nothing to do about it here */ }
  }

  try {
    const token = (req.headers.authorization || "").replace("Bearer ", "");
    const { data: auth } = await supabase.auth.getUser(token);
    const user = auth?.user;
    if (!user) return res.status(401).json({ error: "Sign in to vote." });
    userId = user.id;

    const slug = String(req.body?.slug ?? "").trim().toLowerCase().slice(0, 60);
    finalistId = String(req.body?.finalist_id ?? "").trim().slice(0, 64);
    if (!slug || !finalistId) return res.status(400).json({ error: "Which film?" });

    const { data: festival } = await supabase
      .from("festivals").select("id, slug, allow_change, status").eq("slug", slug).maybeSingle();
    if (!festival) return res.status(404).json({ error: "No such festival." });
    festivalId = festival.id;

    const since = new Date(Date.now() - 60 * 1000).toISOString();

    const { count: mine } = await supabase
      .from("festival_vote_log").select("id", { count: "exact", head: true })
      .eq("user_id", user.id).gte("created_at", since);
    if ((mine ?? 0) >= PER_USER_PER_MINUTE) {
      await log("rate_limited_user");
      return res.status(429).json({ error: "That is a lot of tries in one minute. Give it a moment." });
    }

    if (ip) {
      const { count: fromIp } = await supabase
        .from("festival_vote_log").select("id", { count: "exact", head: true })
        .eq("ip", ip).gte("created_at", since);
      if ((fromIp ?? 0) >= PER_IP_PER_MINUTE) {
        await log("rate_limited_ip");
        return res.status(429).json({ error: "Too many votes from this network at once. Try again in a moment." });
      }
    }

    const { data: existing } = await supabase
      .from("festival_votes").select("id, finalist_id")
      .eq("festival_id", festival.id).eq("user_id", user.id).maybeSingle();

    if (existing) {
      if (existing.finalist_id === finalistId) {
        await log("already_voted_same");
        return res.status(200).json({ ok: true, finalist_id: finalistId, unchanged: true });
      }
      if (!festival.allow_change) {
        await log("blocked_second_vote");
        return res.status(409).json({ error: "You have already voted in this festival.", finalist_id: existing.finalist_id });
      }
      const { error } = await supabase
        .from("festival_votes").update({ finalist_id: finalistId }).eq("id", existing.id);
      if (error) {
        await log("change_refused");
        return res.status(400).json({ error: error.message.replace(/^.*?:\s*/, "") });
      }
      await log("changed");
      return res.status(200).json({ ok: true, finalist_id: finalistId, changed: true });
    }

    const { error } = await supabase.from("festival_votes").insert({
      festival_id: festival.id, finalist_id: finalistId, user_id: user.id,
    });

    if (error) {
      // 23505 is the unique index doing its job on two taps that arrived at
      // once. Treat it as the vote that did land, not as a failure.
      if (error.code === "23505") {
        await log("duplicate_race");
        return res.status(200).json({ ok: true, finalist_id: finalistId, unchanged: true });
      }
      await log("refused");
      return res.status(400).json({ error: error.message.replace(/^.*?:\s*/, "") });
    }

    await log("voted");
    return res.status(200).json({ ok: true, finalist_id: finalistId });
  } catch (err) {
    console.error("[festival-vote]", err);
    await log("error");
    return res.status(500).json({ error: "Your vote did not go through. Please try again." });
  }
}
