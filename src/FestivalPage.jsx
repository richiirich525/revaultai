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

  if (state === "loading") return <FestivalSkeleton />;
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

  const isDemo = festival.is_demo === true;

  /*
    A demo festival keeps itself out of search, whatever it is called.

    This used to be a hardcoded path in seo.js matching /festivals/demo and
    nothing else, which was fine while there was one demo. The moment a
    preview is built carrying a real organizer's name and branding, that rule
    covers the wrong page: their name would be indexable on a site they have
    not agreed to yet. The festival's own flag is the thing that knows.
  */
  if (typeof document !== "undefined" && isDemo) {
    let tag = document.querySelector('meta[name="robots"]');
    if (!tag) { tag = document.createElement("meta"); tag.setAttribute("name", "robots"); document.head.appendChild(tag); }
    tag.setAttribute("content", "noindex, nofollow");
  }

  return (
    <div className="page">
      <style>{SHIMMER}</style>
      {/*
        The header sits inside the same section as the grid so their left
        edges line up at every width. It used to be a bare element on .page,
        which gave the title no horizontal padding while the grid below had
        margins, and the mismatch was most obvious on a phone.
      */}
      <section className="section">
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
      </section>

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
          {finalists.map((f, i) => {
            const creation = f.creation_id ? creations[f.creation_id] : null;
            const poster = f.poster_url || creation?.thumbnail_image || creation?.hero_image || null;
            const mine = myVote === f.id;
            const run = runtimeLabel(f.runtime_seconds);
            const showPct = tally && (festival.results_mode === "live" || festival.status === "results_revealed");
            // This festival is settled for this voter: they have voted and
            // cannot change it, so every card but theirs is spent.
            const spent = !!myVote && !changeable && !mine;
            const open2 = () => setWatching(f);
            return (
              <article key={f.id} className="rev-card" style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", background: "var(--bg2)" }}>
                {/*
                  A div with role="button" rather than a real button, because a
                  heading inside a button is invalid HTML and the card has to
                  carry one for anybody reading the page by its structure.
                  Enter and Space are wired by hand for the same reason: a div
                  gets neither for free.

                  The Vote control is deliberately a sibling and not a child.
                  Nesting it would mean every vote also opened the player, and
                  stopPropagation to undo that is a patch over the wrong shape.
                */}
                <div
                  role="button"
                  tabIndex={0}
                  className="rev-open"
                  onClick={open2}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open2(); }
                  }}
                  aria-label={`Watch ${f.title}${f.creator_name ? ", by " + f.creator_name : ""}${run ? ", " + run : ""}`}
                >
                  <div style={{ position: "relative" }}>
                    <Poster src={poster} alt={`Poster for ${f.title}`} eager={i < 3} />
                    {isDemo && (
                      <span style={{ position: "absolute", top: 8, left: 8, background: "rgba(8,8,12,0.82)", color: "var(--text)", border: "1px solid var(--border)", padding: "3px 8px", borderRadius: 999, fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                        Sample
                      </span>
                    )}
                    {run && (
                      <span style={{ position: "absolute", bottom: 8, right: 8, background: "rgba(8,8,12,0.82)", color: "var(--text)", padding: "3px 7px", borderRadius: 4, fontFamily: "'DM Mono', monospace", fontSize: 11 }}>
                        {run}
                      </span>
                    )}
                  </div>
                  <div style={{ padding: "14px 14px 0" }}>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 22, fontWeight: 400, margin: 0 }}>{f.title}</h2>
                    <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11, marginTop: 4 }}>
                      {/* Runtime lives on the poster chip, not here too. */}
                      {f.creator_name || "Unknown"}
                    </div>
                  </div>
                </div>
                <div style={{ padding: "0 14px 14px" }}>

                  {showPct && (
                    <div style={{ marginTop: 10 }} aria-label={`${pct(f.id)} percent of votes`}>
                      <div style={{ height: 6, background: "var(--border)", borderRadius: 3, overflow: "hidden" }}>
                        <div style={{ width: pct(f.id) + "%", height: "100%", background: accent }} />
                      </div>
                      <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11, marginTop: 4 }}>{pct(f.id)}%</div>
                    </div>
                  )}

                  {/*
                    Spent, not just "not yours".

                    After a vote in a festival that does not allow changes,
                    every other card used to keep a live looking Vote button
                    that the server would refuse. Asking somebody to click a
                    thing in order to be told no is worse than showing them
                    plainly that the choice is made. Visible in the recorded
                    demo: five buttons still inviting a tap that could not
                    work.
                  */}
                  <button
                    onClick={() => (mine || spent ? null : startVote(f))}
                    disabled={!open || mine || spent}
                    style={{
                      marginTop: 12, width: "100%", minHeight: 48, borderRadius: 6, cursor: open && !(mine && !changeable) ? "pointer" : "default",
                      border: mine ? `1px solid ${accent}` : "1px solid var(--border)",
                      background: mine ? accent : "transparent",
                      color: mine ? onAccent : "var(--text)",
                      fontFamily: "'DM Mono', monospace", fontSize: 12, letterSpacing: "0.1em", textTransform: "uppercase",
                      opacity: mine ? 1 : open && !spent ? 1 : 0.4,
                    }}
                  >
                    {mine ? "Your vote" : spent ? "Voted elsewhere" : open ? "Vote" : "Voting closed"}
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
          <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "16px 0 4px", flexWrap: "wrap" }}>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 28, fontWeight: 400, margin: 0 }}>{watching.title}</h2>
            {isDemo && (
              <span style={{ background: "rgba(255,255,255,0.08)", color: "var(--text)", border: "1px solid var(--border)", padding: "3px 8px", borderRadius: 999, fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase" }}>
                Sample
              </span>
            )}
          </div>
          <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 12 }}>
            {watching.creator_name || ""}
            {runtimeLabel(watching.runtime_seconds) ? ` · ${runtimeLabel(watching.runtime_seconds)}` : ""}
          </div>
          <button
            onClick={() => startVote(watching)}
            disabled={!open || (!!myVote && !changeable)}
            style={{ marginTop: 20, width: "100%", minHeight: 52, borderRadius: 6, border: 0, background: accent, color: onAccent, fontFamily: "'DM Mono', monospace", fontSize: 13, letterSpacing: "0.1em", textTransform: "uppercase", cursor: "pointer", opacity: open ? 1 : 0.5 }}
          >
            {myVote === watching.id ? "Your vote"
              : myVote && !changeable ? "You have already voted"
              : open ? "Vote for this film" : "Voting closed"}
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
  return <EmbedPlayer embed={embed} finalist={finalist} creation={creation} />;
}

/*
  The iframe, with the poster held over it until it paints.

  A YouTube or Vimeo embed is a black rectangle for the few hundred
  milliseconds between the element existing and the host drawing anything, and
  on a cinema wifi it is considerably longer than that. Showing the film's own
  poster underneath, with a spinner, means the modal opens onto the film
  rather than onto a hole. The iframe is only created when this component
  mounts, which is when the modal opens, so nothing is fetched from a video
  host for six films a visitor never watches.
*/
function EmbedPlayer({ embed, finalist, creation }) {
  const [ready, setReady] = useState(false);
  const poster = finalist.poster_url || creation?.thumbnail_image || creation?.hero_image || null;

  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", background: "var(--bg2)", borderRadius: 6, overflow: "hidden" }}>
      <iframe
        src={embed.src}
        title={finalist.title}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        onLoad={() => setReady(true)}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }}
      />
      {!ready && (
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
          {poster
            ? <img src={poster} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.55)" }} />
            : <div className="rev-shim" style={{ width: "100%", height: "100%" }} />}
          <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center" }}>
            <span className="rev-spin" style={{ width: 34, height: 34, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.25)", borderTopColor: "#fff", display: "block" }} />
          </div>
        </div>
      )}
      <span className="sr-only" role="status" aria-live="polite">{ready ? "Player ready" : "Loading the film"}</span>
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

/*
  The shimmer, and why the skeleton is shaped like the page.

  A festival link is opened from a phone in a cinema as the lights come up,
  on whatever signal the building has. The old loading state was one line of
  text, then six black squares, then pictures: three distinct layouts in about
  two seconds, which reads as broken even when it is merely slow. This holds
  the shape of the finished page from the first paint so nothing jumps.
*/
const SHIMMER = `
@keyframes revShimmer { 0% { background-position: -420px 0 } 100% { background-position: 420px 0 } }
.rev-shim {
  background: linear-gradient(90deg, var(--bg2) 0%, rgba(255,255,255,0.045) 50%, var(--bg2) 100%);
  background-size: 420px 100%;
  animation: revShimmer 1.4s linear infinite;
}
@media (prefers-reduced-motion: reduce) { .rev-shim { animation: none } }
@keyframes revSpin { to { transform: rotate(360deg) } }
.rev-spin { animation: revSpin 900ms linear infinite; }
@media (prefers-reduced-motion: reduce) { .rev-spin { animation: none } }
.rev-card { transition: border-color 140ms ease, transform 140ms ease; }
.rev-card:hover { border-color: var(--muted); }
.rev-open { display: block; width: 100%; text-align: left; background: none; border: 0; padding: 0; cursor: pointer; }
.rev-open:focus-visible { outline: 2px solid #fff; outline-offset: 3px; border-radius: 8px; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }
`;

function FestivalSkeleton() {
  return (
    <div className="page">
      <style>{SHIMMER}</style>
      <section className="section">
        <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: 24, marginBottom: 32 }}>
          <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
            <div className="rev-shim" style={{ width: 44, height: 44, borderRadius: 4 }} />
            <div style={{ flex: 1 }}>
              <div className="rev-shim" style={{ height: 34, width: "min(420px, 70%)", borderRadius: 4 }} />
              <div className="rev-shim" style={{ height: 12, width: 180, borderRadius: 4, marginTop: 10 }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
            <div className="rev-shim" style={{ height: 22, width: 110, borderRadius: 999 }} />
            <div className="rev-shim" style={{ height: 22, width: 140, borderRadius: 999 }} />
          </div>
        </div>
        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ border: "1px solid var(--border)", borderRadius: 8, overflow: "hidden", background: "var(--bg2)" }}>
              <div className="rev-shim" style={{ aspectRatio: "16/9" }} />
              <div style={{ padding: 14 }}>
                <div className="rev-shim" style={{ height: 20, width: "70%", borderRadius: 4 }} />
                <div className="rev-shim" style={{ height: 11, width: "45%", borderRadius: 4, marginTop: 8 }} />
                <div className="rev-shim" style={{ height: 48, borderRadius: 6, marginTop: 12 }} />
              </div>
            </div>
          ))}
        </div>
      </section>
      <span className="sr-only" role="status" aria-live="polite">Loading the festival</span>
    </div>
  );
}

/*
  A poster that is never a black box.

  The tile holds its own shimmer until the image reports it has decoded, then
  the picture fades over the top. An image that fails leaves the shimmer
  stopped rather than a hole, because a still rectangle reads as a film
  without a poster, and a black one reads as a bug.
*/
function Poster({ src, alt, eager }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return (
    <div style={{ position: "relative", width: "100%", aspectRatio: "16/9", background: "var(--bg2)", overflow: "hidden" }}>
      {!loaded && !failed && <div className="rev-shim" style={{ position: "absolute", inset: 0 }} />}
      {src && !failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          fetchpriority={eager ? "high" : "low"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          style={{
            position: "absolute", inset: 0, width: "100%", height: "100%",
            objectFit: "cover", display: "block",
            opacity: loaded ? 1 : 0, transition: "opacity 260ms ease",
          }}
        />
      )}
      {failed && (
        <div style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11 }}>
          No poster
        </div>
      )}
    </div>
  );
}
