// src/lib/seo.js — per-page titles, descriptions, canonical, and social tags.
// Called once from App.jsx whenever the page changes.

const SITE = "https://www.revaultai.com";
const SITE_NAME = "RevaultAI";
const DEFAULT_IMAGE = SITE + "/og-image.png";

const DEFAULT = {
  title: "RevaultAI — The AI-Native Creative Vault",
  description:
    "A curated archive of exceptional AI-generated films, short films and animation. Signal over noise.",
};

// Static pages. Titles stay under ~60 characters, descriptions under ~155,
// so Google shows them in full instead of truncating with an ellipsis.
export const PAGES = {
  home: {
    title: "RevaultAI — Curated AI Films, Shorts and Animation",
    description:
      "A curated gallery of exceptional AI-generated films, short films and animation. A vault, not a feed — creators keep 80% of net revenue.",
  },
  explore: {
    title: "Explore AI Films and Creations — RevaultAI",
    description:
      "Browse every AI-generated film, short film and animation published to the RevaultAI gallery. Curated, reviewed, and free to watch.",
  },
  creators: {
    title: "AI Filmmakers and Creators — RevaultAI",
    description:
      "Meet the AI filmmakers shaping the medium. Browse creator profiles, portfolios, and the tools behind their work on RevaultAI.",
  },
  feed: { title: "Following — RevaultAI", description: "The latest work from the AI filmmakers you follow on RevaultAI." },
  generate: {
    title: "Generate AI Video — RevaultAI",
    description:
      "Turn a prompt into a cinematic film clip with Veo, Kling, Seedance, MiniMax or Wan, then submit it straight to the RevaultAI archive.",
  },
  submit: {
    title: "Submit Your AI Film — RevaultAI",
    description: "Share your AI-native film, animation, or prompt collection with the RevaultAI archive.",
  },
  about: {
    title: "About RevaultAI — A Studio Lot, Rebuilt in Software",
    description:
      "RevaultAI is a studio lot rebuilt in software: a stage, camera department, wardrobe, script supervisor, lab, cutting room and production office for AI film.",
  },
  faq: {
    title: "FAQ — How RevaultAI Works",
    description:
      "How premium films work, what creators earn, who owns uploaded work, and everything else about the RevaultAI platform.",
  },
  guidelines: {
    title: "Submission Guidelines — RevaultAI",
    description:
      "What we accept, what we reject, and how to get featured. Quality standards for submitting AI films to the RevaultAI archive.",
  },
  "premium-films": {
    title: "Premium Films — Own the Work, Back the Creator",
    description:
      "Every film on RevaultAI streams free. Buying a premium film gets you a full-quality download and pays the creator directly.",
  },
  "become-creator": {
    title: "Become a Creator on RevaultAI",
    description:
      "Showcase your AI films, build a creator profile, sell premium work, and keep 80% of net revenue. Join the RevaultAI creator community.",
  },
    discovered: {
    title: "Discovered — Exceptional AI Films From the Web | RevaultAI",
    description:
      "A hand-picked exhibition of remarkable AI-generated films from across the web, credited to their directors and streaming from their own channels.",
  },
  "ai-video-generator": {
    // Five model families, ten tiers — see src/lib/genModels.js, which is the
    // list the Generate page actually offers. Naming all five here would push
    // the title past the length a result page shows, so the names live in the
    // description, where there is room for the versions too.
    title: "AI Video Generator — Five Frontier Models | RevaultAI",
    description:
      "Generate AI video with Veo 3.1, Kling 3.0, Seedance 2.5, MiniMax and Wan 2.6, then upscale to 4K, extend and lip-sync — one credit balance, no subscription.",
  },
  "founding-creators": {
    title: "Founding Creators Wanted — RevaultAI",
    description:
      "We are selecting a small founding cohort of AI filmmakers. Top placement, 80% of net revenue, and a permanent founding-creator badge.",
  },
  "prompt-builder": {
    title: "Video Prompt Builder — Free AI Prompt Generator | RevaultAI",
    description: "Turn a rough idea into a structured video prompt for Veo, Kling, Runway, Wan, Hailuo or Seedance. Free, no account needed.",
  },
  prompts: {
    title: "AI Video Prompts — Free Copy-and-Paste Prompt Directory",
    description:
      "Free director-grade video prompts for Seedance 2.5, Veo 3.1, and Kling 3.0. Copy, paste, and generate. No account needed.",
  },
  cast: {
    title: "Cast Yourself in a Movie \u2014 One Photo, Free | RevaultAI",
    description:
      "Upload one photo and become a character that stays you from shot to shot. Draw yourself as a cartoon, comic or anime, put yourself in a scene, and bring friends into the same shot. Free, no account.",
  },
  animate: {
    title: "Turn Your Photo Into a Cartoon — Free, No Account | RevaultAI",
    description:
      "Upload one photo and get yourself drawn as a cartoon, comic, anime, claymation, watercolor or pencil — recognizably you in every one. Four drawings free, no account needed.",
  },
  memory: {
    title: "Memory Cinema \u2014 Film the Day You Actually Had | RevaultAI",
    description:
      "Write a line about your day, add a few photos, and film it as the genre you choose. Photos are read for setting, never for faces. A day stays a draft until you ask for it.",
  },
  "recording-studio": {
    title: "Voice Over for AI Video — Scene Read-Through | RevaultAI",
    description: "Hear a scene read in your characters' own voices before you generate it. Set a voice once in the Vault and it is used every time that character speaks.",
  },
  autopsy: {
    title: "Generation Autopsy — Why Your AI Video Failed | RevaultAI",
    description: "Paste the prompt behind a disappointing generation and find out what in the wording broke it — with a revised prompt built to hold. Free, no account.",
  },
  tools: {
    title: "AI Filmmaking Tools — Free Shot Lists & Prompts | RevaultAI",
    description: "Twenty-five tools for planning, writing and checking an AI film. Scene breakdowns, coverage, blocking, continuity checks and more — most free, no account.",
  },
  pricing: {
    title: "Pricing — Credits for AI Video Generation | RevaultAI",
    // Price interpolated so this is not the one place a figure is typed twice.
    description: `Buy credits once, spend them per second of output. Three packs from ${priceLabel(CREDIT_PACKS[0])}, no subscription, and the planning tools are free. Creators keep 80%.`,
  },
  lot: {
    title: "Lot Supervisor — Staging, Coverage, Continuity | RevaultAI",
    description: "The departments a film needs beyond the camera: block a scene, plan the coverage an editor needs, and catch a reverse that crosses the 180-degree line.",
  },
  rehearsal: {
    title: "Previz Software for Scene Blocking in AI Video | RevaultAI",
    description: "Free previz and scene blocking for AI video: start from a blocked scene, autosave in your browser and export a storyboard sheet, animatic MP4 or share link.",
  },
  blocking: {
    title: "Blocking & Performance Director — Free Tool | RevaultAI",
    description: "Stage a scene: where characters stand and move relative to camera, playable acting direction, and delivery notes on every line. Free, no account.",
  },
  "frame-planner": {
    title: "Frame Planner — Plan the First and Last Frame | RevaultAI",
    description: "Decide where your shot starts and where it lands. Two frame descriptions, an image prompt for each, and the motion between. Free, no account.",
  },
  coverage: {
    title: "Coverage Planner — What Your Scene Needs to Cut | RevaultAI",
    description: "Plan the shots an editor needs: master, singles, over-the-shoulders, reactions, inserts — plus what's missing and what it costs you. Free, no account.",
  },
  "shot-director": {
    title: "Shot Director — Three Ways to Shoot Any Moment | RevaultAI",
    description: "Describe a beat and get three directorial approaches: shot size, lens, camera move, lighting, blocking and a full prompt for each. Free, no account.",
  },
  "continuity-check": {
    title: "AI Video Continuity Checker — Shot List Review | RevaultAI",
    description: "Paste your shot prompts and get a script supervisor's read: characters described two ways, wardrobe drift, unmotivated lighting. Free, no account.",
  },
  "which-model": {
    title: "Which AI Video Model Should You Use? — Free Tool | RevaultAI",
    description: "Describe your shot and get a straight answer: which model fits, how long to make it, and what it costs. Veo, Kling, Wan and Seedance compared. Free.",
  },
  "scene-breakdown": {
    title: "Scene Breakdown — Free AI Shot List Generator | RevaultAI",
    description: "Turn a scene into a numbered shot list with camera, lighting, duration and a full prompt per shot. Locked character continuity. Free, no account.",
  },
  search: { title: "Search — RevaultAI", description: "Search films, creators, Discovered, prompts and the Journal across RevaultAI." },
  contact: { title: "Contact — RevaultAI", description: "Support, creator inquiries, DMCA, and partnership contacts for RevaultAI." },
  terms: { title: "Terms of Service — RevaultAI", description: "The terms governing use of the RevaultAI platform." },
  privacy: { title: "Privacy Policy — RevaultAI", description: "How RevaultAI collects, uses, and protects your data." },
  refunds: { title: "Refund Policy — RevaultAI", description: "How refunds work for digital purchases on RevaultAI." },
  dmca: { title: "DMCA Policy — RevaultAI", description: "How to report copyright infringement on RevaultAI." },
  "ai-disclaimer": {
    title: "AI Content Disclaimer — RevaultAI",
    description: "All content on RevaultAI is AI-generated. What that means for accuracy, ownership, and responsible use.",
  },
};

import { CREDIT_PACKS, priceLabel } from "./creditPacks.js";
import { MODELS } from "../prompts/models.js";

// Prompt-directory model pages, built from the MODELS data so adding a model
// automatically adds its route, title, and description.
export const PROMPT_MODEL_PAGES = MODELS.map((m) => ({
  path: "/prompts/" + m.slug,
  title: m.title,
  description: m.description,
}));

// Pages that should never appear in search results. 
export const NOINDEX = new Set(["settings", "admin", "set-password", "email-confirmed", "purchase-success", "feed", "generate", "search", "vault", "takes", "projects", "specs", "finish", "world"]);

/*
  Paths kept out of the index that NOINDEX cannot express.

  NOINDEX is keyed by page name, and every festival is the page "festival", so
  putting festivals in that set would hide the real ones too. The demo is the
  only festival that should never be found: it is a public URL with voting
  open on sample films, and a stranger arriving from a search result and
  casting a vote in it is confusing for them and useless for us.

  robots.txt carries the same rule, because this one is set by JavaScript
  after the page loads and a crawler is not obliged to wait for that.
*/
const NOINDEX_PATHS = ["/festivals/demo"];

function pathIsNoindex(path) {
  const clean = String(path || "").replace(/\/+$/, "").toLowerCase();
  return NOINDEX_PATHS.includes(clean);
}

import { POSTS } from "../blog/posts.js";
import { receiptTitle, receiptSummary } from "./receiptCopy.js";

function clip(text, max) {
  const s = String(text ?? "").replace(/\s+/g, " ").trim();
  if (s.length <= max) return s;
  return s.slice(0, max - 1).replace(/[\s,.;:—-]+$/, "") + "…";
}

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

function setLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.setAttribute("rel", rel);
    document.head.appendChild(el);
  }
  el.setAttribute("href", href);
}

function setRobots(shouldIndex) {
  setMeta("name", "robots", shouldIndex ? "index, follow" : "noindex, nofollow");
}

// Article + FAQ structured data for Journal posts.
function setPostSchema(post) {
  const existing = document.getElementById("fc-post-schema");
  if (existing) existing.remove();
  if (!post) return;
  const url = SITE + "/blog/" + post.slug;
  const graph = [
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      dateModified: post.date,
      author: { "@type": "Person", name: post.author },
      publisher: { "@type": "Organization", name: SITE_NAME, url: SITE },
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      image: DEFAULT_IMAGE,
      url: url,
    },
  ];
  if (Array.isArray(post.faq) && post.faq.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: post.faq.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  const script = document.createElement("script");
  script.id = "fc-post-schema";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(graph);
  document.head.appendChild(script);
}

/*
  Structured data so Google can show film pages as video results.

  This is the second VideoObject a film page can carry. scripts/prerender.js
  already writes one into the HTML at build time, with the publisher, the
  embed URL and a guard that emits nothing unless a thumbnail and an upload
  date both exist. Googlebot runs this file's JavaScript afterwards, so an
  unconditional block here gave one page two VideoObjects, and this was the
  weaker of the pair: no url, no publisher, no embedUrl, and an uploadDate
  of undefined whenever created_at was missing, which JSON.stringify drops
  from the output entirely. That dropped key is the "Missing field
  uploadDate" Search Console reports, and the creator without a url is the
  non-critical one beside it.

  So: stand down when the prerendered block is present, and when it is not
  — a film published since the last build — emit the same shape it would
  have, under the same guard. An incomplete VideoObject is worse than none.
*/
function setVideoSchema(creation) {
  const existing = document.getElementById("fc-video-schema");
  if (existing) existing.remove();
  if (!creation) return;

  const alreadyPrerendered = [...document.querySelectorAll('script[type="application/ld+json"]')]
    .some((s) => s.id !== "fc-video-schema" && (s.textContent || "").includes('"VideoObject"'));
  if (alreadyPrerendered) return;

  const uploadDate = creation.created_at ? new Date(creation.created_at).toISOString() : null;
  const thumb = creation.thumbnail_image || creation.hero_image || null;
  if (!thumb || !uploadDate) return;

  const username = creation.creator?.username;
  const data = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: creation.title,
    description: clip(creation.prompt_full || creation.title, 300),
    thumbnailUrl: [thumb],
    uploadDate,
    url: SITE + "/film/" + creation.id,
    genre: creation.category,
    creator: {
      "@type": "Person",
      name: creation.creator?.display_name || username,
      ...(username ? { url: SITE + "/creator/" + username } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE,
      logo: { "@type": "ImageObject", url: DEFAULT_IMAGE },
    },
    isAccessibleForFree: !creation.is_premium,
  };
  // Must be the player this page actually loads, which DetailPage renders
  // from youtube-nocookie. Declaring youtube.com here left Google unable to
  // match the markup to the embed and reporting no watch page.
  if (creation.youtube_id) data.embedUrl = `https://www.youtube-nocookie.com/embed/${creation.youtube_id}?rel=0&modestbranding=1`;
  else if (creation.mux_playback_id) data.contentUrl = `https://stream.mux.com/${creation.mux_playback_id}.m3u8`;

  const script = document.createElement("script");
  script.id = "fc-video-schema";
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

/*
  A receipt's metadata, applied once its data has loaded.

  Separate from applySEO because the facts are not in `creations` — the page
  fetches them itself. Calling this from ReceiptPage after its await is what
  makes the ordering safe: child effects run before parent effects, so a
  synchronous write here would be overwritten by App's applySEO on the same
  pass, while a write after an await lands after it.

  This only matters for in-app navigation. Crawlers and link unfurlers do
  not run JavaScript, and what they read is the static HTML that
  scripts/prerender.js writes using the same two helpers.
*/
export function applyReceiptSEO(creation, receipt) {
  if (!creation) return;
  const who = creation.creator?.display_name || creation.creator?.username || null;
  const title = clip(receiptTitle(creation.title, who), 65);
  const description = receiptSummary(receipt?.facts ?? {}, receipt?.visibility ?? {}, receipt?.commentary);
  const url = SITE + "/receipt/" + creation.id;
  const image = creation.thumbnail_image || creation.hero_image || DEFAULT_IMAGE;

  document.title = title;
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", image);
  setMeta("property", "og:type", "article");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", image);
  setLink("canonical", url);
}

export function applySEO({ page, detailId, creatorUser, creations }) {
  let meta = PAGES[page] || DEFAULT;
  let image = DEFAULT_IMAGE;
  let path = window.location.pathname;
  let creation = null;

  if (page === "detail" && detailId) {
    creation = (creations || []).find((c) => c.id === detailId) || null;
    if (creation) {
      const who = creation.creator?.display_name || creation.creator?.username || "a RevaultAI creator";
      meta = {
        title: clip(`${creation.title} — AI Film by ${who} | RevaultAI`, 65),
        description: clip(
          creation.prompt_full
            ? `${creation.title}: an AI-generated ${String(creation.category || "film").toLowerCase()} by ${who}. ${creation.prompt_full}`
            : `${creation.title}, an AI-generated film by ${who} on RevaultAI.`,
          155
        ),
      };
      image = creation.thumbnail_image || creation.hero_image || DEFAULT_IMAGE;
    } else {
      meta = { title: "Film — RevaultAI", description: DEFAULT.description };
    }
  }

if (page === "blog") {
    meta = { title: "The Vault Journal — AI Filmmaking Craft & Tools | RevaultAI", description: "Essays and comparisons on AI filmmaking: models, prompts, workflows, and the craft of AI-native film. From the RevaultAI founder's desk." };
  }
  if (page === "blog-post") {
    const post = POSTS.find((p) => "/blog/" + p.slug === path);
    if (post) meta = { title: clip(post.seoTitle || post.title, 70), description: clip(post.description, 160) };
  }

  if (page === "profile" && creatorUser) {
    meta = {
      title: clip(`${creatorUser} — AI Filmmaker on RevaultAI`, 65),
      description: clip(
        `Films, prompts, and workflows by ${creatorUser} on RevaultAI — a curated archive of AI-native creative work.`,
        155
      ),
    };
  }

  const title = meta.title;
  const description = meta.description;
  const canonical = SITE + (path === "/" ? "/" : path.replace(/\/$/, ""));

  document.title = title;
  setMeta("name", "title", title);
  setMeta("name", "description", description);
  setMeta("property", "og:title", title);
  setMeta("property", "og:description", description);
  setMeta("property", "og:url", canonical);
  setMeta("property", "og:image", image);
  setMeta("property", "og:type", page === "detail" ? "video.other" : "website");
  setMeta("property", "og:site_name", SITE_NAME);
  setMeta("name", "twitter:card", "summary_large_image");
  setMeta("name", "twitter:title", title);
  setMeta("name", "twitter:description", description);
  setMeta("name", "twitter:image", image);
  setMeta("name", "twitter:url", canonical);
  setLink("canonical", canonical);
  setRobots(!NOINDEX.has(page) && !pathIsNoindex(path));
  setVideoSchema(page === "detail" ? creation : null);
  setPostSchema(page === "blog-post" ? POSTS.find((p) => "/blog/" + p.slug === path) : null);
}