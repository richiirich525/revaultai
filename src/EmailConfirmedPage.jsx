import { WELCOME_CREDITS, WELCOME_GRANT_OPEN } from "./lib/genModels.js";

/*
  EmailConfirmedPage — RevaultAI
  The landing page after a confirmation link.

  This is the one moment when somebody has just proved they want an account
  and is sitting on a page with nothing to do. It used to offer a single
  button back to the homepage, which is the furthest point from the tool.

  The generator is the destination because that is also where the welcome
  credits are handed over: they are granted when the generator opens, not at
  signup, so the button is both the next step and the thing that makes the
  number in its own label true.
*/

export default function EmailConfirmedPage({ setPage }) {
  return (
    <div className="page">
      <div className="empty-state" style={{ paddingTop: 120 }}>
        <div className="empty-text" style={{ color: "var(--text)", fontSize: 18, marginBottom: 12 }}>
          Email confirmed.
        </div>
        <div className="empty-text" style={{ marginBottom: 32 }}>
          Your account is now active.
        </div>
        <div>
          <button className="btn-primary" onClick={() => setPage("generate")}>
            Open the generator{WELCOME_GRANT_OPEN ? ` (${WELCOME_CREDITS} free credits)` : ""}
          </button>
        </div>
        <div style={{ marginTop: 16 }}>
          <button
            onClick={() => setPage("home")}
            style={{ background: "none", border: "none", color: "var(--muted)", cursor: "pointer",
                     font: "inherit", fontSize: 12, padding: 0 }}
          >
            Back to Home
          </button>
        </div>
      </div>
    </div>
  );
}
