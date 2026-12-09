import { ADMIN_EMAILS } from "../src/lib/admin.js";

/*
  requireAdmin — RevaultAI

  The server half of the admin check. src/lib/admin.js decides what the
  interface draws; this decides what the database will actually do, which is
  the only one of the two that an attacker cannot skip.

  Returns the user on success. On failure it has already written the response,
  so the caller returns immediately:

      const user = await requireAdmin(req, res, supabase);
      if (!user) return;

  Deliberately answers 401 for "not signed in" and 403 for "signed in and not
  an admin", rather than one blurred message. The admin is the only person who
  will ever read either, and knowing which of the two happened is the
  difference between a stale session and a real problem.
*/
export async function requireAdmin(req, res, supabase) {
  const token = (req.headers.authorization || "").replace("Bearer ", "");
  if (!token) {
    res.status(401).json({ error: "Not signed in" });
    return null;
  }
  const { data, error } = await supabase.auth.getUser(token);
  const user = data?.user;
  if (error || !user) {
    res.status(401).json({ error: "Not signed in" });
    return null;
  }
  if (!ADMIN_EMAILS.includes((user.email ?? "").toLowerCase())) {
    res.status(403).json({ error: "Not authorized" });
    return null;
  }
  return user;
}
