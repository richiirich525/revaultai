import { Resend } from "resend";
import { createClient } from "@supabase/supabase-js";

/*
  notify-rejection — RevaultAI

  The twin of notify-approval, and the more important of the two.

  Rejecting a submission used to be one click that set a status. The creator
  was told nothing: not that it had been looked at, not what was wrong, not
  whether it was worth fixing. Someone who spent a weekend on a film and got
  silence does not submit a second one.

  A person reviewing every film and saying why is the thing an algorithmic
  platform structurally cannot do, and it was a claim rather than a feature.
  The reason is required here, not optional, because an email that says "your
  film was rejected" and nothing else is worse than the silence it replaces.
*/

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const authHeader = req.headers.authorization ?? "";
  const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Unauthorized" });

  const supabase = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.VITE_SUPABASE_ANON_KEY
  );

  const { data: { user }, error: authError } = await supabase.auth.getUser(token);
  if (authError || !user || user.email !== "richardgarland999@gmail.com") {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { creationId, creationTitle, creatorUserId, reason } = req.body ?? {};
  if (!creationId || !creationTitle || !creatorUserId) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  const note = String(reason ?? "").trim();
  if (!note) {
    return res.status(400).json({ error: "A rejection needs a reason — that is the whole point of this route" });
  }

  const supabaseAdmin = createClient(
    process.env.VITE_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  const { data: creatorData, error: creatorError } = await supabaseAdmin.auth.admin.getUserById(creatorUserId);
  if (creatorError || !creatorData?.user?.email) {
    return res.status(404).json({ error: "Could not find creator email" });
  }

  const creatorEmail = creatorData.user.email;
  const creatorName = creatorData.user.user_metadata?.full_name ?? creatorEmail.split("@")[0];

  // The note is a person's words going into an HTML email. Escape it.
  const esc = (s) => String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error: emailError } = await resend.emails.send({
    from: "RevaultAI <noreply@revaultai.com>",
    to: creatorEmail,
    replyTo: "rich@revaultai.com",
    subject: `About your submission "${creationTitle}"`,
    html: `
      <div style="font-family: sans-serif; max-width: 560px; margin: 0 auto; background: #0E0F14; color: #E8E6F0; padding: 40px 32px; border-radius: 8px;">
        <div style="font-size: 13px; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; margin-bottom: 32px;">
          REVAULT<span style="color: #7B3FE4;">AI</span>
        </div>
        <h1 style="font-size: 28px; font-weight: 300; margin-bottom: 16px; color: #E8E6F0;">
          Not this one, and here is why.
        </h1>
        <p style="font-size: 14px; color: #6B6878; line-height: 1.7; margin-bottom: 20px;">
          Hi ${esc(creatorName)}, I watched <strong style="color: #E8E6F0;">&ldquo;${esc(creationTitle)}&rdquo;</strong> and I am not putting it in the gallery as it stands. This is what stopped it:
        </p>
        <div style="border-left: 3px solid #7B3FE4; padding: 4px 0 4px 16px; margin-bottom: 24px; font-size: 14px; color: #E8E6F0; line-height: 1.7;">
          ${esc(note)}
        </div>
        <p style="font-size: 14px; color: #6B6878; line-height: 1.7; margin-bottom: 24px;">
          If that is fixable, fix it and send it again. Resubmitting is welcome and a second look costs you nothing. If you think I have it wrong, reply to this email and tell me so.
        </p>
        <a href="https://www.revaultai.com/guidelines" style="display: inline-block; background: #7B3FE4; color: white; padding: 12px 28px; border-radius: 4px; text-decoration: none; font-size: 12px; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;">
          Read the guidelines
        </a>
        <p style="font-size: 11px; color: #6B6878; margin-top: 40px; line-height: 1.6;">
          You&rsquo;re receiving this because you submitted a creation to RevaultAI. A person reviews every submission.
        </p>
      </div>
    `,
  });

  if (emailError) {
    console.error("[notify-rejection] Resend error:", emailError);
    return res.status(500).json({ error: "Failed to send email: " + emailError.message });
  }

  return res.status(200).json({ success: true });
}
