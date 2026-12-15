/*
  HomeNew — RevaultAI

  What has been added lately, on the homepage, for the visitor who does not
  follow any of this anywhere else. Most people who land here have never seen
  a post about the site and have no way of knowing that the thing they would
  actually want was built last week.

  Adding an entry is one object in NEW, newest first. Keep it to six: a list
  longer than that stops being news and becomes a second features section,
  and the Journal and the changelog already exist for the full record.

  An entry carries either `page` (a page key, routed through setPage) or
  `href` (a real URL, for anything setPage cannot reach, such as a journal
  post, which needs a slug the page key does not carry).

  Dates are the point. "New" with no date is a claim that goes stale quietly
  and is still sitting there in March.
*/

import { WELCOME_GRANT_OPEN } from "./lib/genModels.js";

const NEW = [
  {
    date: "2026-12-09",
    title: "HappyWan",
    body: "Forty-five seconds in a single take with synchronized sound, which is longer than anything else on the generator. At 480p a full forty-five seconds costs 45 credits, so your free credits cover one finished piece rather than four short clips.",
    page: "generate",
    cta: "Try the model",
  },
  {
    date: "2026-11-25",
    title: "Sound",
    body: "A cut that feels flat is usually a cut with no score. What music does that generated audio cannot, where to find it cleared for publishing, and which way round to cut.",
    href: "/blog/how-to-score-an-ai-short-film",
    cta: "Read the guide",
  },
  {
    date: "2026-11-11",
    title: "Kling 4.0",
    body: "Thirty seconds in a single take, at 1080p, for 120 credits. The only other way to get thirty seconds costs three times that, at lower resolution.",
    page: "generate",
    cta: "Try the model",
  },
  {
    date: "2026-11-09",
    title: "Part 2",
    body: "Continue a shot from the frame it ended on. The cast, model and framing carry over, and the prompt comes with it, so you change the action rather than the whole scene.",
    page: "takes",
    cta: "Continue a shot",
  },
  {
    date: "2026-10-26",
    title: "Story Worlds",
    body: "Walk into a take you already made. It becomes a place you can move around in and speak to, with nothing to set up first.",
    page: "takes",
    cta: "Walk into one",
  },
  {
    date: "2026-10-25",
    title: "Memory Cinema",
    body: "Write a line about your day, drop in a few photos, and film it as the genre you pick. It stays a draft until you ask for it.",
    page: "memory",
    cta: "Film a day",
  },
];

/*
  The welcome-grant entry, added to NEW only while the grant is actually
  open. The grant was paused on 2026-12-15, and a homepage still offering
  60 free credits would be the site making a promise the server no longer
  keeps. Kept here rather than deleted because this is a pause: when it
  comes back, the copy should not have to be rewritten from memory.
*/
const WELCOME_NEW = {
    date: "2026-12-04",
    title: "60 free credits",
    body: "Open the generator and 60 credits are added to your account. That is four five-second shots at 1080p on the model the generator opens with, before you have entered a card or paid anything.",
    page: "generate",
    cta: "Start with them",
  };

if (WELCOME_GRANT_OPEN) NEW.unshift(WELCOME_NEW);

/* Written out rather than computed, so the month never renders in a locale
   that turns 2026-10-25 into something nobody asked for. */
const MONTHS = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

function pretty(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${MONTHS[m - 1]} ${d}, ${y}`;
}

export default function HomeNew({ setPage }) {
  return (
    <section className="hn-wrap">
      <style>{`
        .hn-wrap { padding: 64px 48px; border-bottom: 1px solid var(--border); background: var(--bg); }
        .hn-inner { max-width: 1180px; margin: 0 auto; }
        .hn-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 24px; flex-wrap: wrap; margin-bottom: 32px; }
        .hn-eyebrow { font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.22em; color: var(--accent); text-transform: uppercase; margin-bottom: 12px; }
        .hn-title { font-family: 'Cormorant Garamond', serif; font-weight: 300; font-size: clamp(28px, 3.4vw, 40px); color: var(--text); line-height: 1.15; }
        .hn-sub { font-family: 'DM Mono', monospace; font-size: 12px; color: var(--muted); line-height: 1.9; max-width: 460px; margin-top: 8px; }
        .hn-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .hn-card { background: var(--bg2); border: 1px solid var(--border); border-radius: 8px; padding: 24px; display: flex; flex-direction: column; gap: 10px; transition: border-color 0.25s; }
        .hn-card:hover { border-color: var(--border-hover); }
        .hn-date { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.18em; color: var(--accent); text-transform: uppercase; }
        .hn-card h3 { font-family: 'Syne', sans-serif; font-size: 15px; font-weight: 700; color: var(--text); margin: 0; }
        .hn-card p { font-family: 'DM Mono', monospace; font-size: 11px; color: var(--muted); line-height: 1.8; margin: 0; flex: 1; }
        .hn-link { font-family: 'DM Mono', monospace; font-size: 11px; color: var(--accent-text, var(--accent)); background: none; border: none; padding: 0; text-align: left; cursor: pointer; align-self: flex-start; }
        .hn-link:hover { text-decoration: underline; }
        .hn-ctas { display: flex; gap: 14px; margin-top: 30px; flex-wrap: wrap; }
        @media (max-width: 900px) { .hn-grid { grid-template-columns: 1fr 1fr; } }
        @media (max-width: 600px) {
          .hn-wrap { padding: 44px 24px; }
          .hn-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      <div className="hn-inner">
        <div className="hn-head">
          <div>
            <div className="hn-eyebrow">Recently added</div>
            <div className="hn-title">What&rsquo;s New</div>
            <div className="hn-sub">
              The site changes most weeks. This is what showed up lately, with dates,
              so you can tell what is actually new.
            </div>
          </div>
        </div>

        <div className="hn-grid">
          {NEW.map((item) => (
            <div className="hn-card" key={item.date + item.title}>
              <div className="hn-date">{pretty(item.date)}</div>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
              {item.href ? (
                <a className="hn-link" href={item.href} style={{ textDecoration: "none" }}>
                  {item.cta} &rarr;
                </a>
              ) : (
                <button className="hn-link" type="button" onClick={() => setPage(item.page)}>
                  {item.cta} &rarr;
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="hn-ctas">
          <button className="btn-ghost" onClick={() => setPage("blog")}>Read the Journal</button>
          <button className="btn-ghost" onClick={() => setPage("tools")}>See everything</button>
        </div>
      </div>
    </section>
  );
}
