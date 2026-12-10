import { createClient } from "@supabase/supabase-js";
import { Resend } from "resend";
import { probeAnthropic, summarizeGenerations } from "./_providerHealth.js";

/*
  daily-digest — RevaultAI

  One email a morning instead of one email a signup.

  Built on 2026-12-08, the evening 249 signups arrived in 48 hours and finding
  out whether they were real took most of a night of hand-written SQL. The
  notification-per-signup design works at ten a day and falls apart at a
  hundred: by the time you have read them you know every address and nothing
  about the wave.

  So this answers the questions that actually matter once a day. Is the number
  up or down. Did anybody pay. Did anybody generate. And the one that took
  longest to work out by hand: is this real, or is it one person wearing many
  hats.

  All the counting happens in signup_digest() rather than here, so there is one
  definition of "activated" and it sits next to the hand-run queries in
  sql/signup-health.sql rather than drifting away from them in JavaScript.
*/

const TO = "richardgarland999@gmail.com";
const BRAND = "#7B3FE4";
const INK = "#E8E6F0";
const PAPER = "#0E0F14";

function esc(s) {
  return String(s ?? "").replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
  );
}

function row(label, value, note) {
  return `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #22242E;color:#9B98AD;font-size:13px;">${esc(label)}</td>
      <td style="padding:10px 0;border-bottom:1px solid #22242E;color:${INK};font-size:15px;text-align:right;">
        <strong>${esc(value)}</strong>${note ? `<span style="color:#9B98AD;font-size:12px;"> ${esc(note)}</span>` : ""}
      </td>
    </tr>`;
}

export default async function handler(req, res) {
  /*
    Vercel sends Authorization: Bearer <CRON_SECRET> on scheduled invocations
    when that variable is set. The same header lets this be run by hand to test
    it. Without the variable set, this route refuses everyone rather than
    defaulting to open: an unprotected endpoint that emails out your signup
    numbers is worse than one that does not run.
  */
  const expected = process.env.CRON_SECRET;
  if (!expected) {
    console.error("[daily-digest] CRON_SECRET is not set; refusing to run");
    return res.status(500).json({ error: "Not configured" });
  }
  if (req.headers.authorization !== `Bearer ${expected}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  try {
    const supabase = createClient(
      process.env.VITE_SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY
    );

    const { data: d, error } = await supabase.rpc("signup_digest");
    if (error) {
      console.error("[daily-digest] signup_digest failed:", error);
      return res.status(500).json({ error: "Digest query failed" });
    }

    /*
      Provider health. Both failures of 2026-12-09 were silent: a balance ran
      out and the only thing that noticed was a person using the site. These
      two reads are what makes the next one arrive by email instead.
    */
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { data: genRows } = await supabase
      .from("generations").select("status, error_message").gte("created_at", since)
      // Capped deliberately. Supabase would cut this off at its own default
      // anyway, and a day with more than 2000 generations is a day where the
      // headline is the volume rather than the failure rate.
      .limit(2000);
    const gen = summarizeGenerations(genRows ?? []);
    const probes = await probeAnthropic({ key: process.env.ANTHROPIC_API_KEY });
    const anthropicDown = probes.filter((p) => !p.ok);

    const aliases = d.alias_hits ?? [];
    const domains = d.top_domains ?? [];
    const fresh = d.new_domains ?? [];

    /*
      The headline is whichever thing most deserves to be the first line read
      on a phone at eight in the morning. Money first, then anything that looks
      like abuse, then the plain number.
    */
    const headline =
      anthropicDown.length
        ? `${anthropicDown.length === probes.length ? "Anthropic is not answering" : "A model is not answering"}`
        : gen.balance > 0
        ? `The generator is refusing jobs: ${gen.balance} blocked on the fal balance`
        : d.credits_sold > 0
        ? `${d.purchases} purchase${d.purchases === 1 ? "" : "s"}, ${d.credits_sold} credits sold`
        : aliases.length > 0
          ? `${aliases.length} inbox${aliases.length === 1 ? "" : "es"} holding more than one account`
          : `${d.signups} signup${d.signups === 1 ? "" : "s"}`;

    const html = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;background:${PAPER};color:${INK};padding:40px 32px;border-radius:8px;">
      <div style="font-size:13px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;margin-bottom:28px;">
        REVAULT<span style="color:${BRAND};">AI</span>
      </div>
      <h1 style="font-size:22px;font-weight:300;margin:0 0 4px;color:${INK};">${esc(headline)}</h1>
      <div style="color:#9B98AD;font-size:12px;margin-bottom:28px;">in the last 24 hours</div>

      ${
        anthropicDown.length || gen.balance > 0
          ? `<div style="border-left:3px solid #F87171;padding:12px 16px;margin-bottom:24px;background:#17121A;">
              <div style="color:#F87171;font-size:13px;font-weight:600;margin-bottom:8px;">Providers</div>
              <div style="color:#9B98AD;font-size:13px;line-height:1.7;">
                ${anthropicDown.map((p) => `Anthropic, ${esc(p.model)}: ${esc(p.detail || ("HTTP " + p.status))}`).join("<br>")}
                ${anthropicDown.length && gen.balance ? "<br>" : ""}
                ${gen.balance ? `fal refused ${esc(gen.balance)} job${gen.balance === 1 ? "" : "s"} on the balance in the last 24 hours.` : ""}
              </div>
            </div>`
          : `<div style="border-left:3px solid #3FA66A;padding:12px 16px;margin-bottom:24px;background:#101713;">
              <div style="color:#3FA66A;font-size:13px;">
                Anthropic answered on ${esc(probes.length)} model${probes.length === 1 ? "" : "s"}.
                ${gen.failed ? `fal failed ${esc(gen.failed)} of ${esc(gen.total)} jobs, none on the balance.` : "No fal job failed on the balance."}
              </div>
              <div style="color:#6E6B80;font-size:11px;margin-top:6px;line-height:1.5;">
                The fal line looks backwards at what already failed. It cannot
                tell you the balance is about to run out.
              </div>
            </div>`
      }

      <table style="width:100%;border-collapse:collapse;margin-bottom:28px;">
        ${row("Signups", d.signups)}
        ${row("Confirmed", d.confirmed, `${d.pct_confirmed}%`)}
        ${row("Generated something", d.activated, `${d.pct_activated}%`)}
        ${row("Credits spent", d.credits_spent)}
        ${row("Purchases", d.purchases, d.credits_sold ? `${d.credits_sold} credits` : "")}
        ${row("Generations", `${gen.completed} done`, gen.failed ? `${gen.failed} failed` : "none failed")}
      </table>

      ${
        aliases.length
          ? `<div style="border-left:3px solid #F87171;padding:12px 16px;margin-bottom:24px;background:#17121A;">
              <div style="color:#F87171;font-size:13px;font-weight:600;margin-bottom:8px;">Worth a look</div>
              <div style="color:#9B98AD;font-size:13px;line-height:1.6;">
                ${aliases.map((a) => `${esc(a.inbox)} &mdash; ${esc(a.accounts)} accounts`).join("<br>")}
                <br><br>These resolve to one mailbox. Gmail ignores dots and anything after a plus sign.
              </div>
            </div>`
          : `<div style="border-left:3px solid #3FA66A;padding:12px 16px;margin-bottom:24px;background:#101713;">
              <div style="color:#3FA66A;font-size:13px;">No inbox is holding more than one account.</div>
            </div>`
      }

      ${
        domains.length
          ? `<div style="color:#9B98AD;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:10px;">Where they came from</div>
             <div style="color:${INK};font-size:13px;line-height:1.8;margin-bottom:24px;">
               ${domains.map((x) => `${esc(x.domain)} <span style="color:#9B98AD;">${esc(x.accounts)}</span>`).join("<br>")}
             </div>`
          : ""
      }

      ${
        fresh.length
          ? `<div style="color:#9B98AD;font-size:12px;letter-spacing:0.1em;text-transform:uppercase;margin-bottom:10px;">New domains</div>
             <div style="color:${INK};font-size:13px;line-height:1.8;margin-bottom:24px;">${fresh.map(esc).join("<br>")}</div>`
          : ""
      }

      <div style="color:#6E6B80;font-size:12px;border-top:1px solid #22242E;padding-top:16px;">
        ${esc(d.total_users)} accounts in total, holding ${esc(d.credits_outstanding)} credits.
        <br>Deeper checks live in sql/signup-health.sql.
      </div>
    </div>`;

    const resend = new Resend(process.env.RESEND_API_KEY);
    const { error: emailError } = await resend.emails.send({
      from: "RevaultAI <noreply@revaultai.com>",
      to: TO,
      replyTo: "rich@revaultai.com",
      subject: `RevaultAI daily: ${headline}`,
      html,
    });
    if (emailError) {
      console.error("[daily-digest] Resend error:", emailError);
      return res.status(500).json({ error: "Send failed" });
    }

    // Returned as well as emailed, so this can be curled when something looks
    // wrong rather than waiting for tomorrow morning.
    return res.status(200).json({ sent: true, headline, providers: { anthropic: probes, fal: gen } });
  } catch (err) {
    console.error("[daily-digest] error:", err);
    return res.status(500).json({ error: "Digest failed" });
  }
}
