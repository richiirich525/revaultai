/*
  videoLinks — RevaultAI
  Reading YouTube and Vimeo links, and the thumbnail URL for a YouTube id.
  Shared by the cards that show a film and by the submission form that
  accepts a link to one.
*/

export function youtubeThumb(id, res = "maxresdefault") {
  return `https://i.ytimg.com/vi/${id}/${res}.jpg`;
}

export function parseVimeoUrl(raw) {
  const v = (raw ?? "").trim();
  if (!v) return null;
  if (/^\d{6,12}$/.test(v)) return { id: v, hash: null };
  const m = v.match(/vimeo\.com\/(?:video\/)?(\d{6,12})(?:[/?]h=|\/)?([A-Za-z0-9]+)?/);
  if (!m) return null;
  return { id: m[1], hash: m[2] && m[2].length >= 6 ? m[2] : null };
}

export async function fetchVimeoThumb(id, hash) {
  try {
    const target = `https://vimeo.com/${id}${hash ? "/" + hash : ""}`;
    const r = await fetch(`https://vimeo.com/api/oembed.json?url=${encodeURIComponent(target)}&width=1280`);
    if (!r.ok) return null;
    const j = await r.json();
    return j.thumbnail_url || null;
  } catch { return null; }
}

export function parseYouTubeId(raw) {
  const v = (raw ?? "").trim();
  if (!v) return null;
  if (/^[A-Za-z0-9_-]{11}$/.test(v)) return v;
  const m = v.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

/*
  Will YouTube actually let us embed this?

  A creator can upload a film, make it public, and still have "Allow
  embedding" switched off, which is the default on some channels. The link
  looks perfect, the id parses, the thumbnail loads, and the film page shows a
  black rectangle reading "Playback on other websites has been disabled by the
  video owner". That shipped and sat in the gallery unnoticed until somebody
  opened it, because nothing anywhere ever asked the question.

  oEmbed answers it for nothing: 200 for a video we can embed, 401 or 403 for
  one we cannot, 404 for one that is private or deleted.

  Returns true when embedding is refused, false when it is fine, and null when
  we could not tell. Null is deliberately not "refused": a network hiccup
  between a creator and YouTube is not a reason to reject their film.
*/
export async function youtubeEmbedBlocked(id) {
  if (!id) return null;
  try {
    const r = await fetch(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${id}&format=json`
    );
    if (r.ok) return false;
    // Measured against YouTube on 2026-12-08: 200 for a film that embeds,
    // 401 for one with embedding switched off, 400 for one that is not there
    // at all. 400 is included because a request this code built from an id
    // parseYouTubeId already validated cannot be malformed, so a 400 means
    // the video, not the request. Anything else, including every 5xx, is
    // YouTube having a bad moment and falls through to null.
    if ([400, 401, 403, 404].includes(r.status)) return true;
    return null;
  } catch {
    return null;
  }
}
