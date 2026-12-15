import { useState } from "react";
import { supabase } from "./lib/supabase.js";
import { WELCOME_CREDITS, welcomeShots, WELCOME_GRANT_OPEN } from "./lib/genModels.js";
import { humanAuthError } from "./lib/authErrors.js";
import Turnstile from "./lib/Turnstile.jsx";

/*
  AuthModal — RevaultAI
  Extracted from App.jsx.
*/

const TABS = ["signin", "signup", "forgot"];

export default function AuthModal({ onClose, notify, initialTab = "signin" }) {
  // Which tab opens depends on why the modal was opened. Someone clicking a
  // "join" call to action does not have an account yet, and asking them to
  // sign in to one is how you lose them.
  const [tab, setTab] = useState(TABS.includes(initialTab) ? initialTab : "signin");
  const [email, setEmail] = useState(""); const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false); const [error, setError] = useState(null); const [success, setSuccess] = useState(null);
  /*
    Cloudflare's token, and a counter that forces a fresh one.

    A token is spent the moment it reaches Supabase, successfully or not. So
    every attempt bumps attempt, the widget resets, and somebody who mistypes
    their password gets a real "wrong password" on the retry rather than a
    verification error caused by us reusing a dead token.

    captchaOff is set only when the widget itself could not load. The submit
    button stays live in that case: Supabase will refuse and the person reads
    why, which beats a button that never enables and never explains.
  */
  const [captchaToken, setCaptchaToken] = useState(null);
  const [attempt, setAttempt] = useState(0);
  const [captchaOff, setCaptchaOff] = useState(false);
  const captchaReady = captchaOff || !!captchaToken;
  const siteUrl = window.location.hostname === "localhost" ? window.location.origin : "https://revaultai.com";
  function reset() { setError(null); setSuccess(null); }
  async function handleSignIn(e) { e.preventDefault(); reset(); setLoading(true); const { error: err } = await supabase.auth.signInWithPassword({ email, password, options: { captchaToken } }); setLoading(false); setAttempt((n) => n + 1); if (err) { setError(humanAuthError(err.message)); return; } notify("Welcome back to RevaultAI."); onClose(); }
  async function handleSignUp(e) { e.preventDefault(); reset(); setLoading(true); const { error: err } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${siteUrl}/email-confirmed`, captchaToken } }); setLoading(false); setAttempt((n) => n + 1); if (err) { setError(humanAuthError(err.message)); return; } setSuccess("Account created. Check your email to confirm."); }
  async function handleForgotPassword(e) { e.preventDefault(); if (!email.trim()) { setError("Please enter your email address."); return; } reset(); setLoading(true); const { error: err } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${siteUrl}/set-password`, captchaToken }); setLoading(false); setAttempt((n) => n + 1); if (err) { setError(humanAuthError(err.message)); return; } setSuccess("Password reset email sent."); }
  function handleOverlayClick(e) { if (e.target === e.currentTarget) onClose(); }
  return (
    <div className="auth-overlay" onClick={handleOverlayClick}>
      <div className="auth-modal-wrap">
        <div className="auth-modal">
          <button className="auth-close" onClick={onClose}>&#10005;</button>
          <div className="auth-header">
            <div className="auth-logo">REVAULT<span>AI</span></div>
            <div className="auth-tabs">
              <button className={"auth-tab" + (tab === "signin" ? " active" : "")} onClick={() => { setTab("signin"); reset(); }}>Sign In</button>
              <button className={"auth-tab" + (tab === "signup" ? " active" : "")} onClick={() => { setTab("signup"); reset(); }}>Create Account</button>
              <button className={"auth-tab" + (tab === "forgot" ? " active" : "")} onClick={() => { setTab("forgot"); reset(); }}>Reset Password</button>
            </div>
          </div>
          <div className="auth-body">
            {tab === "signin" && (<form onSubmit={handleSignIn}><div className="auth-field"><label className="auth-label">Email</label><input className="auth-input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus /></div><div className="auth-field"><label className="auth-label">Password</label><input className="auth-input" type="password" placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>{error && <div className="auth-error">{error}</div>}{error && <div className="auth-link" onClick={() => { setTab("signup"); reset(); }}>No account yet? Create one</div>}{success && <div className="auth-success">{success}</div>}<Turnstile onToken={setCaptchaToken} onUnavailable={() => setCaptchaOff(true)} resetSignal={attempt} /><button className="auth-submit" type="submit" disabled={loading || !captchaReady}>{loading ? "Signing in..." : "Sign In"}</button><div className="auth-link" onClick={() => { setTab("forgot"); reset(); }}>Forgot password?</div></form>)}
            {tab === "signup" && (<form onSubmit={handleSignUp}>{WELCOME_GRANT_OPEN && <div className="auth-note">{WELCOME_CREDITS} free credits when you open the generator, enough for {welcomeShots()} five-second shots at 1080p. No card.</div>}<div className="auth-field"><label className="auth-label">Email</label><input className="auth-input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus /></div><div className="auth-field"><label className="auth-label">Password</label><input className="auth-input" type="password" placeholder="Min. 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} /></div>{error && <div className="auth-error">{error}</div>}{success && <div className="auth-success">{success}</div>}<Turnstile onToken={setCaptchaToken} onUnavailable={() => setCaptchaOff(true)} resetSignal={attempt} /><button className="auth-submit" type="submit" disabled={loading || !!success || !captchaReady}>{loading ? "Creating..." : "Create Account"}</button>{!success && <div className="auth-link" onClick={() => { setTab("signin"); reset(); }}>Already have an account? Sign in</div>}</form>)}
            {tab === "forgot" && (<form onSubmit={handleForgotPassword}><div className="auth-field"><label className="auth-label">Email</label><input className="auth-input" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required autoFocus /></div>{error && <div className="auth-error">{error}</div>}{success && <div className="auth-success">{success}</div>}<Turnstile onToken={setCaptchaToken} onUnavailable={() => setCaptchaOff(true)} resetSignal={attempt} /><button className="auth-submit" type="submit" disabled={loading || !!success || !captchaReady}>{loading ? "Sending..." : "Send Reset Link"}</button><div className="auth-link" onClick={() => { setTab("signin"); reset(); }}>Back to sign in</div></form>)}
          </div>
        </div>
      </div>
    </div>
  );
}
