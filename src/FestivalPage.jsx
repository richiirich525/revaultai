import { useCallback, useEffect, useState } from "react";
import MuxPlayer from "@mux/mux-player-react";
import { supabase } from "./lib/supabase.js";
import { getSessionToken } from "./lib/session.js";
import Turnstile from "./lib/Turnstile.jsx";
import {
  embedFor, readableOn, runtimeLabel, timeLeft, localTimeLabel,
  rememberPendingVote, readPendingVote, clearPendingVote,
} from "./lib/festival.js";

/*
  FestivalPage — RevaultAI Festivals

  The public page an audience lands on, usually by scanning a code on a screen
  as the lights come up. Mobile first for that reason, and the vote button is
  the largest thing on the card on purpose.

  THE FLOW THIS PAGE EXISTS TO PROTECT

  Tap vote, sign up, confirm an email, come back, vote. Four steps where there
  used to be one, because signing up now means a captcha as well. Every one of
  them is a place a voter gives up, so the film they picked is remembered
  before they leave and the page resumes on exactly that film when they
  return. A grid with no memory of what they chose loses most of them.

  WHAT THIS PAGE CANNOT DO

  It cannot count votes in reveal mode. festival_votes has no public read
  policy beyond a voter's own row, and festival_results refuses to return a
  tally until the reveal. So there is no number on this page to leak, rather
  than a number that is merely not drawn.
*/

export default function FestivalPage({ slug, user, notify, setPage, openAuth }) {
  const [festival, setFestival] = useState(null);
  const [finalists, setFinalists] = useState([]);
  const [creations, setCreations] = useState({});
  const [myVote, setMyVote] = useState(null);
  const [results, setResults] = useState(null);
  const [state, setState] = useState("loading");
  const [watching, setWatching] = useState(null);
  const [confirming, setConfirming] = useState(null);
  const [thanks, setThanks] = useState(null);
  const [busy, setBusy] = useState(false);
  const [resendToken, setResendToken] = useState(null);
  const [resendAttempt, setResendAttempt] = useState(0);
  const [, setTick] = useState(0);
  const [pendingId, setPendingId] = useState(() => readPendingVote(slug));

  const confirmed = !!(user && (user.confirmed_at || user.email_confirmed_at));

  const loadResults = useCallback(async (s) => {
    const { data } = await supabase.rpc("festival_results", { p_slug: s });
    setResults(data ?? null);
  }, []);

  useEffect(() => {
    const live = { current: true };
    (async () => {
      const { data: f } = await supabase
        .from("festivals").select("*").eq("slug", slug).maybeSingle();
      if (!live.current) return;
      if (!f) { setState("missing"); return; }
      setFestival(f);

      const { data: fl } = await supabase
        .from("festival_finalists").select("*").eq("festival_id", f.id).order("sort_order");
      if (!live.current) return;
      setFinalists(fl ?? []);

      const ids = (fl ?? []).map((x) => x.creation_id).filter(Boolean);
      if (ids.length) {
        const { data: cr } = await supabase
          .from("creations").select("id, title, youtube_id, vimeo_id, vimeo_hash, mux_playback_id, mux_signed, thumbnail_image, hero_image")
          .in("id", ids);
        if (live.current) setCreations(Object.fromEntries((cr ?? []).map((c) => [c.id, c])));
      }
      await loadResults(slug);
      if (live.current) setState("ready");
    })();
    return () => { live.current = false; };
  }, [slug, loadResults]);

  // Our own vote, which is the one row RLS lets a voter read.
  useEffect(() => {
    const live = { current: true };
    (async () => {
      if (!user || !festival) { setMyVote(null); return; }
      const { data } = await supabase
        .from("festival_votes").select("finalist_id")
        .eq("festival_id", festival.id).eq("user_id", user.id).maybeSingle();
      if (live.current) setMyVote(data?.finalist_id ?? null);
    })();
    return () => { live.current = false; };
  }, [user, festival]);

  // The countdown, and live percentages while voting is open.
  useEffect(() => {
    const t = setInterval(() => {
      setTick((n) => n + 1);
      if (festival?.results_mode === "live" && festival?.status === "voting_open") loadResults(slug);
    }, 15000);
    return () => clearInterval(t);
  }, [festival, slug, loadResults]);

  /*
    The vote somebody started before they had an account.

    Derived rather than pushed into state by an effect. Reading localStorage
    once at mount and then working out whether to show the confirm step is the
    same answer with no cascading render, and it cannot get out of step with
    the finalists arriving or the session resolving, which are two separate
    awaits that land in either order.
  */
  const resumeFilm = (!confirming && confirmed && !myVote && pendingId)
    ? finalists.find((f) => f.id === pendingId) || null
    : null;
  const confirmTarget = confirming || resumeFilm;

  function dismissConfirm() {
    setConfirming(null);
    if (resumeFilm) { clearPendingVote(); setPendingId(null); }
  }

  const accent = festival?.accent_color || "#7B3FE4";
  const onAccent = readableOn(accent);
  const open = festival?.status === "voting_open";
  const changeable = !!festival?.allow_change;

  function startVote(film) {
    if (!open) { notify("Voting is not open."); return; }
    if (!user) {
      /*
        Both halves, and they cover different journeys. Storage survives the
        trip out to an inbox and back, which is a fresh page load. State
        covers signing in through the modal right here, where the page never
        unmounts and so never re-reads storage. Writing only the first one
        meant the modal path silently did nothing, which is what happened on
        2026-12-08 and is the single journey the demo is built around.
      */
      rememberPendingVote(slug, film.id);
      setPendingId(film.id);
      notify("Create an account to vote. It takes a moment and we will bring you right back.");
      openAuth("signup");
      return;
    }
    if (!confirmed) { setConfirming(film); return; }
    if (myVote && !changeable) { notify("You have already voted in this festival."); return; }
    setConfirming(film);
  }

  async function castVote(film) {
    setBusy(true);
    try {
      const token = await getSessionToken();
      const res = await fetch("/api/festival-vote", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
        body: JSON.stringify({ slug, finalist_id: film.id }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Your vote did not go through.");
      clearPendingVote();
      setMyVote(film.id);
      setConfirming(null);
      setWatching(null);
      setThanks(film);
      if (festival.results_mode === "live") loadResults(slug);
    } catch (err) { notify(err.message); }
    setBusy(false);
  }

  async function resendConfirmation() {
    setBusy(true);
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: user.email,
        options: { captchaToken: resendToken },
      });
      setResendAttempt((n) => n + 1);
      if (error) throw new Error(error.message);
      notify("Sent. Check your inbox, then come back to this page.");
    } catch (err) { notify(err.message); }
    setBusy(false);
  }

  if (state === "loading") {
    return <div className="page"><div className="empty-state"><div className="empty-text">Loading the festival...</div></div></div>;
  }
  if (state === "missing") {
    return (
      <div className="page">
        <div className="empty-state">
          <div className="empty-text">No festival at that address.</div>
          <button className="btn-ghost" style={{ marginTop: 16 }} onClick={() => setPage("home")}>Back to RevaultAI</button>
        </div>
      </div>
    );
  }

  const left = open ? timeLeft(festival.voting_closes_at) : timeLeft(festival.voting_opens_at);
  const tally = results?.tally || null;
  const totalVotes = results?.total_votes ?? 0;
  const pct = (id) => {
    if (!tally || !totalVotes) return 0;
    const row = tally.find((t) => t.id === id);
    return row ? Math.round((row.votes / totalVotes) * 100) : 0;
  };
  const winner = tally && tally.length ? tally[0] : null;

  return (
    <div className="page">
      <header style={{ borderBottom: "1px solid var(--border)", paddingBottom: 24, marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          {festival.host_logo_url && (
            <img src={festival.host_logo_url} alt={(festival.host_name || "Host") + " logo"}
              style={{ height: 44, width: "auto", borderRadius: 4 }} />
          )}
          <div>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 38, fontWeight: 300, margin: 0, lineHeight: 1.1 }}>
              {festival.name}
            </h1>
            {festival.host_name && (
              <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12, marginTop: 4 }}>
                Presented by {festival.host_name}
              </div>
            )}
          </div>
        </div>

        {festival.description && (
          <p style={{ color: "var(--muted)", maxWidth: 680, marginTop: 16, lineHeight: 1.7 }}>{festival.description}</p>
        )}

        <div aria-live="polite" style={{ marginTop: 16, display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ background: accent, color: onAccent, padding: "4px 10px", borderRadius: 999, fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase" }}>
            {festival.status === "voting_open" ? "Voting open"
              : festival.status === "results_revealed" ? "Results in"
              : festival.status === "voting_closed" ? "Voting closed" : "Coming soon"}
          </span>
          {left && (
            <span style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12 }}>
              {open ? `${left} left to vote` : `opens in ${left}`}
            </span>
          )}
          {festival.voting_closes_at && (
            <span style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11 }}>
              closes {localTimeLabel(festival.voting_closes_at)}
            </span>
          )}
        </div>
      </header>

      {festival.status === "results_revealed" && winner && (
        <section style={{ marginBottom: 40, padding: 24, border: `1px solid ${accent}`, borderRadius: 8, textAlign: "center" }}>
          <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--muted)" }}>
            Audience Choice
          </div>
          <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 44, fontWeight: 300, margin: "8px 0", color: accent }}>
            {winner.title}
          </div>
          {winner.creator_name && <div style={{ color: "var(--muted)" }}>{winner.creator_name}</div>}
          <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12, marginTop: 8 }}>
            {winner.votes} of {totalVotes} votes
          </div>
        </section>
      )}

      <section className="section">
        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {finalists.map((f) => {
            const creation = f.creation_id ? creations[f.creation_id] : null;
            const poster = f.poster_url || creation?.thumbnail_image || creation?.hero_image || null;
            const mine = myVote === f.id;
            const run = runtimeLabel(f.runtime_seconds);
            const showPct = tally && (festival.results_mode === "live" || festival.status === "results_revealed");
            return (
              <article key={f.id} style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", background: "var(--bg2)" }}>
                <button
                  onClick={() => setWatching(f)}
                  aria-label={`Watch ${f.title}`}
                  style={{ display: "block", width: "100%", padding: 0, border: 0, background: "#000", cursor: "pointer", aspectRatio: "16/9" }}
                >
                  {poster
                    ? <img src={poster} alt={`Poster for ${f.title}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                    : <span style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12 }}>Watch</span>}
                </button>
                <div style={{ padding: 14 }}>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, margin: 0 }}>{f.title}</h2>
                  <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11, marginTop: 4 }}>
                    {f.creator_name || "Unknown"}{run ? ` · ${run}` : ""}
                  </div>

                  {showPct && (
                    <div style={{ marginTop: 10 }} aria-label={`${pct(f.id)} percent of votes`}>
                      <div style={{ height: 6, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: pct(f.id) + "%", height: "100%", background: accent }} />
                      </div>
                      <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11, marginTop: 4 }}>{pct(f.id)}%</div>
                    </div>
                  )}

                  <button
                    onClick={() => (mine && !changeable ? null : startVote(f))}
                    disabled={!open || (mine && !changeable)}
                    style={{
                      marginTop: 12, width: "100%", minHeight: 48, borderRadius: 6, cursor: open && !(mine && !changeable) ? "pointer" : "default",
                      border: mine ? `1px solid ${accent}` : "1px solid var(--border)",
                      background: mine ? accent : "transparent",
                      color: mine ? onAccent : "var(--text)",
                      fontFamily: "'DM Mono', monospace", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase",
                      opacity: open || mine ? 1 : 0.5,
                    }}
                  >
                    {mine ? "Your vote" : open ? "Vote" : "Voting closed"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11, marginTop: 32, textAlign: "center" }}>
          Hosted on RevaultAI
        </p>
      </section>

      {watching && (
        <Overlay onClose={() => setWatching(null)} label={watching.title}>
          <Player finalist={watching} creation={watching.creation_id ? creations[watching.creation_id] : null} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 400, margin: "16px 0 4px" }}>{watching.title}</h2>
          <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12 }}>{watching.creator_name || ""}</div>
          <button
            onClick={() => startVote(watching)}
            disabled={!open || (myVote === watching.id && !changeable)}
            style={{ marginTop: 20, width: "100%", minHeight: 52, borderRadius: 6, border: 0, background: accent, color: onAccent, fontFamily: "'DM Mono', monospace", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", opacity: open ? 1 : 0.5 }}
          >
            {myVote === watching.id ? "Your vote" : open ? "Vote for this film" : "Voting closed"}
          </button>
        </Overlay>
      )}

      {confirmTarget && !confirmed && user && (
        <Overlay onClose={dismissConfirm} label="Confirm your email">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 400, marginTop: 0 }}>One more step</h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>
            Check your email to confirm your account, then come back to this page and your vote for{" "}
            <strong style={{ color: "var(--text)" }}>{confirmTarget.title}</strong> will be waiting.
          </p>
          <Turnstile onToken={setResendToken} resetSignal={resendAttempt} />
          <button className="btn-ghost" disabled={busy || !resendToken} onClick={resendConfirmation} style={{ minHeight: 44 }}>
            {busy ? "Sending..." : "Resend the confirmation email"}
          </button>
        </Overlay>
      )}

      {confirmTarget && confirmed && (
        <Overlay onClose={dismissConfirm} label="Confirm your vote">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 26, fontWeight: 400, marginTop: 0 }}>
            Vote for {confirmTarget.title}?
          </h2>
          <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>
            {changeable ? "You can change this until voting closes." : "You cannot change this later."}
          </p>
          <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
            <button onClick={() => castVote(confirmTarget)} disabled={busy}
              style={{ flex: 1, minHeight: 52, borderRadius: 6, border: 0, background: accent, color: onAccent, fontFamily: "'DM Mono', monospace", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer" }}>
              {busy ? "Voting..." : "Yes, vote"}
            </button>
            <button className="btn-ghost" onClick={dismissConfirm} style={{ minHeight: 52 }}>Cancel</button>
          </div>
        </Overlay>
      )}

      {thanks && (
        <Overlay onClose={() => setThanks(null)} label="Thank you">
          <div aria-live="polite">
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 30, fontWeight: 400, marginTop: 0, color: accent }}>Vote counted</h2>
            <p style={{ color: "var(--muted)", lineHeight: 1.7 }}>
              You voted for <strong style={{ color: "var(--text)" }}>{thanks.title}</strong>.
              {festival.results_mode === "reveal"
                ? " The result is announced when voting closes."
                : " Running totals are on the grid behind this."}
            </p>
            <button className="btn-ghost" style={{ minHeight: 44 }}
              onClick={() => {
                const url = `${window.location.origin}/festivals/${slug}`;
                if (navigator.share) navigator.share({ title: festival.name, url }).catch(() => {});
                else { navigator.clipboard?.writeText(url); notify("Link copied."); }
              }}>
              Share this festival
            </button>
          </div>
        </Overlay>
      )}
    </div>
  );
}

function Player({ finalist, creation }) {
  const embed = embedFor(finalist, creation);

  if (embed?.kind === "mux") {
    /*
      A signed asset cannot play without a token and would draw a black
      rectangle, so it is refused here with words instead. Nothing is signed
      today; this is the guard for the day something is.
    */
    if (embed.signed) {
      return (
        <div style={{ aspectRatio: "16/9", background: "#000", display: "grid", placeItems: "center", color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12, textAlign: "center", padding: 16 }}>
          This film is not available to play on a festival page.
        </div>
      );
    }
    return (
      <MuxPlayer
        playbackId={embed.playbackId}
        poster={finalist.poster_url || creation?.thumbnail_image || creation?.hero_image || undefined}
        accentColor="#7c3aed"
        metadata={{ video_id: finalist.id, video_title: finalist.title }}
        style={{ width: "100%", aspectRatio: "16/9", borderRadius: 6, overflow: "hidden" }}
      />
    );
  }

  if (!embed) {
    return (
      <div style={{ aspectRatio: "16/9", background: "#000", display: "grid", placeItems: "center", color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12 }}>
        This film has no playable link yet.
      </div>
    );
  }
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", background: "#000", borderRadius: 6, overflow: "hidden" }}>
      <iframe
        src={embed.src}
        title={finalist.title}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
      />
    </div>
  );
}

function Overlay({ children, onClose, label }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label={label}
      style={{ position: "fixed", inset: 0, background: "rgba(5,5,8,0.88)", zIndex: 90, overflowY: "auto", padding: 16, display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
      <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 10, padding: 20, width: "100%", maxWidth: 680, marginTop: 40 }}>
        <button onClick={onClose} aria-label="Close"
          style={{ float: "right", background: "none", border: 0, color: "var(--muted)", fontSize: 20, cursor: "pointer", minWidth: 44, minHeight: 44 }}>
          &#10005;
        </button>
        {children}
      </div>
    </div>
  );
}
