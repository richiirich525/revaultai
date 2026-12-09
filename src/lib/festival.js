import { parseVimeoUrl, parseYouTubeId } from "./videoLinks.js";

/*
  festival — RevaultAI Festivals
  Reading a finalist's link, keeping a host's color legible, and counting down.
*/

/*
  The player for one finalist.

  Only YouTube and Vimeo, decided 2026-12-08. The film page already carries
  four separate playback paths and one of them has an open black-player bug,
  so a festival night is the wrong place to add a fifth. A finalist that is an
  existing RevaultAI film is embedded from the same ids that film page uses,
  rather than going near the signed premium path: a finalist is a film the
  host is showing an audience, not a purchase.
*/
export function embedFor(finalist, creation) {
  const url = finalist?.external_url;
  if (url) {
    const vimeo = parseVimeoUrl(url);
    if (vimeo) {
      return {
        kind: "vimeo",
        src: `https://player.vimeo.com/video/${vimeo.id}${vimeo.hash ? `?h=${vimeo.hash}&` : "?"}title=0&byline=0&portrait=0`,
      };
    }
    const yt = parseYouTubeId(url);
    if (yt) {
      return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${yt}?rel=0&modestbranding=1` };
    }
    return null;
  }

  /*
    Mux, for a finalist that is a RevaultAI film.

    Originally left out on the grounds that a finalist is a film a host is
    showing an audience rather than a purchase, so the signed premium path had
    no business here. That was right about the signed path and wrong about Mux:
    every film on the admin's own account is a Mux upload, so excluding it
    excluded exactly the films a festival is most likely to want.

    Nothing here is gated. A premium film is free to watch, as it always was;
    what is paid for is the download, and a festival page offers no download.
  */
  if (creation?.mux_playback_id) {
    return { kind: "mux", playbackId: creation.mux_playback_id, signed: creation.mux_signed === true };
  }
  if (creation?.vimeo_id) {
    return {
      kind: "vimeo",
      src: `https://player.vimeo.com/video/${creation.vimeo_id}${creation.vimeo_hash ? `?h=${creation.vimeo_hash}&` : "?"}title=0&byline=0&portrait=0`,
    };
  }
  if (creation?.youtube_id) {
    return { kind: "youtube", src: `https://www.youtube-nocookie.com/embed/${creation.youtube_id}?rel=0&modestbranding=1` };
  }
  return null;
}

/*
  Black or white text on a host's accent color.

  A host picks a color for their poster, not for our dark page, and some of
  them will pick #F2E400. Deciding this by eye once and hardcoding it would
  mean the next host's yellow ships white-on-yellow to a room full of people.
  WCAG relative luminance, which is the published way to answer the question.
*/
export function readableOn(hex) {
  const h = (hex || "").replace("#", "");
  if (h.length !== 6) return "#FFFFFF";
  const channel = (v) => {
    const c = parseInt(v, 16) / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  const L = 0.2126 * channel(h.slice(0, 2)) + 0.7152 * channel(h.slice(2, 4)) + 0.0722 * channel(h.slice(4, 6));
  // 0.179 is where contrast against black and against white are equal.
  return L > 0.179 ? "#000000" : "#FFFFFF";
}

export function runtimeLabel(seconds) {
  if (!seconds || seconds <= 0) return null;
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return m > 0 ? `${m}:${String(s).padStart(2, "0")}` : `0:${String(s).padStart(2, "0")}`;
}

/*
  Time left, in words. Stored in UTC and read in whatever zone the voter's
  browser is in, which is the whole reason this takes a Date and not a string.
*/
export function timeLeft(target) {
  if (!target) return null;
  const ms = new Date(target).getTime() - Date.now();
  if (!isFinite(ms) || ms <= 0) return null;
  const mins = Math.floor(ms / 60000);
  const days = Math.floor(mins / 1440);
  const hours = Math.floor((mins % 1440) / 60);
  const minutes = mins % 60;
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m`;
  return "under a minute";
}

export function localTimeLabel(when) {
  if (!when) return null;
  return new Date(when).toLocaleString(undefined, {
    weekday: "short", month: "short", day: "numeric",
    hour: "numeric", minute: "2-digit", timeZoneName: "short",
  });
}

/*
  The vote a visitor started before they had an account.

  Signing up now means a captcha, an account, an email confirmation and a
  return trip, and somewhere in there the browser leaves the page entirely.
  Without this, every one of those people comes back to a grid with no memory
  of which film they were voting for, and most of them do not start again.
*/
const PENDING = "revaultai.pendingVote";

export function rememberPendingVote(slug, finalistId) {
  try { localStorage.setItem(PENDING, JSON.stringify({ slug, finalistId })); } catch { /* private mode */ }
}

export function readPendingVote(slug) {
  try {
    const raw = localStorage.getItem(PENDING);
    if (!raw) return null;
    const v = JSON.parse(raw);
    return v && v.slug === slug ? v.finalistId : null;
  } catch { return null; }
}

export function clearPendingVote() {
  try { localStorage.removeItem(PENDING); } catch { /* nothing to clear */ }
}

export function pendingVoteSlug() {
  try {
    const raw = localStorage.getItem(PENDING);
    return raw ? (JSON.parse(raw) || {}).slug || null : null;
  } catch { return null; }
}
