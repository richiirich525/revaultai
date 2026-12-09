import { useEffect, useRef, useState } from "react";

/*
  Turnstile — RevaultAI

  Cloudflare's bot check, in front of sign in, sign up and password reset.

  Added 2026-12-08, the night a script made three mailinator.com accounts in
  ten minutes and confirmed two of them four and six seconds after signing up.
  Blocking domains worked and kept working for about three minutes at a time:
  anyone can point a new domain at a disposable mail host, so naming them is a
  race against somebody who can mint names faster than we can read them.

  A script has no eyes. This ends that whole class rather than the current
  instance of it.

  THE SITE KEY IS PUBLIC. It is rendered into the page source by design and
  identifies the widget, nothing more. The secret key, which is the half that
  matters, lives in Supabase and appears nowhere in this repo.

  Verification is Supabase's job, not ours. It holds the secret and calls
  Cloudflare itself when the token arrives with an auth request, so there is
  no siteverify call anywhere in this codebase and there should not be one.

  TOKENS ARE SINGLE USE. A failed submit burns the token, so a second attempt
  with the same one is refused and the person is told their verification
  failed when the real problem was their password. Hence resetSignal: the
  parent bumps it after every attempt and the widget issues a fresh token.
*/

export const TURNSTILE_SITE_KEY = "0x4AAAAAAGnBC5V30sWnrqaj";

const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise = null;
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  if (scriptPromise) return scriptPromise;
  scriptPromise = new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = SCRIPT_SRC;
    s.async = true;
    s.defer = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error("turnstile missing")));
    s.onerror = () => reject(new Error("script blocked"));
    document.head.appendChild(s);
  });
  return scriptPromise;
}

export default function Turnstile({ onToken, onUnavailable, resetSignal = 0 }) {
  const holder = useRef(null);
  const widgetId = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    loadTurnstile()
      .then((ts) => {
        if (!live || !holder.current || widgetId.current !== null) return;
        widgetId.current = ts.render(holder.current, {
          sitekey: TURNSTILE_SITE_KEY,
          theme: "dark",
          callback: (token) => onToken(token),
          "error-callback": () => onToken(null),
          "expired-callback": () => onToken(null),
        });
      })
      .catch(() => {
        /*
          Blocked by an extension, or Cloudflare unreachable. Say so rather
          than leaving a disabled button and no explanation: somebody with a
          strict ad blocker who cannot sign in and cannot see why is a person
          who leaves and never writes to tell you.
        */
        if (!live) return;
        setFailed(true);
        if (onUnavailable) onUnavailable();
      });
    return () => {
      live = false;
    };
    // Rendering once is the point; onToken changes identity every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (resetSignal === 0 || widgetId.current === null || !window.turnstile) return;
    window.turnstile.reset(widgetId.current);
    onToken(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetSignal]);

  if (failed) {
    return (
      <div className="auth-note" style={{ fontSize: 12 }}>
        The verification step could not load. If you use an ad blocker, allow
        challenges.cloudflare.com and reload, or write to rich@revaultai.com.
      </div>
    );
  }

  return <div ref={holder} style={{ margin: "12px 0" }} />;
}
