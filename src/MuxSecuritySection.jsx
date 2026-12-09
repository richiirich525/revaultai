import { useState } from "react";
import { getSessionToken } from "./lib/session.js";

/*
  MuxSecuritySection — RevaultAI

  Turns the premium films from public Mux assets into signed ones.

  This is a screen rather than a console snippet for a reason beyond comfort.
  Getting the access token out of localStorage by hand means knowing the shape
  Supabase happens to store it in this week, and that shape has changed; a
  snippet that silently sends "Bearer undefined" looks exactly like a
  permissions problem. getSessionToken asks Supabase for the token through its
  own API, which is right whatever the storage format is today.

  Dry run first, always. The real run creates a signed playback id, points the
  film at it, and deletes the public one, in that order, so a failure halfway
  leaves a film reachable by its old id rather than reachable by nothing.
*/

export default function MuxSecuritySection({ notify }) {
  const [report, setReport] = useState(null);
  const [busy, setBusy] = useState(false);

  async function run(apply) {
    setBusy(true);
    try {
      const token = await getSessionToken();
      const res = await fetch("/api/mux-sign-premium", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify(apply ? { apply: true } : {}),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "That did not work.");
      setReport(data);
      if (apply) {
        const n = (data.signed || []).length;
        const f = (data.failed || []).length;
        notify(`${n} film${n === 1 ? "" : "s"} secured${f ? `, ${f} failed` : ""}.`);
      }
    } catch (err) { notify(err.message); }
    setBusy(false);
  }

  return (
    <div style={{ marginBottom: 64 }}>
      <div className="section-label">Premium Film Security</div>
      <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.7, maxWidth: 620 }}>
        Every Mux asset here was created with a public playback policy, premium films
        included, so the stream answers without a token and the playback id is in the
        page source. This gives each premium film a signed playback id instead, after
        which only a buyer or the creator can get one.
      </p>
      <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
        <button className="btn-ghost" disabled={busy} onClick={() => run(false)}>
          {busy ? "Working..." : "Dry run"}
        </button>
        <button className="btn-approve" disabled={busy || !report || report.dryRun === false}
          onClick={() => run(true)}>
          Secure them for real
        </button>
      </div>

      {report && (
        <pre style={{ marginTop: 16, background: "var(--bg2)", border: "1px solid var(--border)", borderRadius: 6, padding: 14, color: "var(--text)", fontFamily: "'DM Mono', monospace", fontSize: 11, lineHeight: 1.7, whiteSpace: "pre-wrap", overflowX: "auto" }}>
          {JSON.stringify(report, null, 2)}
        </pre>
      )}
    </div>
  );
}
