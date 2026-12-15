/*
  genModels — RevaultAI
  The video models a creator can generate with, and what a second of each one
  costs in credits.

  This mirrors MODELS in api/generate-video.js, which is the authority: the
  server charges from its own table. These two must stay in step, or the price
  shown before a job is not the price taken for it. Changing a cost here
  without changing it there is a bug.

  Not to be confused with GEN_MODELS in lib/generatorCatalog.js, which is the
  prose catalog for the marketing page and carries no prices.
*/

// Named for what each one does, not for where it sits in a ranking.
// "flagship" was a claim about rank that stopped being true the moment a
// cheaper model did more.
//
// Seedance 2.5 was called "Long take" because thirty seconds in one take was
// the thing nothing else here could do. Kling 4.0 now does thirty seconds at
// 1080p for a third of the credits, so that is no longer what makes Seedance
// 2.5 worth picking — its reference handling and camera control are. The
// label has been left alone rather than changed in passing: it is published
// copy, and renaming a model a creator has been buying is a decision, not a
// tidy-up.
export const GEN_MODELS = [
  { key: "wan-2.6", label: "Wan 2.6 — Fast", costPerSecond: 2, durations: [5, 10, 15], ratios: ["16:9", "9:16", "1:1"] },
  { key: "kling-3.0", label: "Kling 3.0 — Cinematic", costPerSecond: 3, durations: [5, 10], ratios: ["16:9", "9:16", "1:1"], ratioFromImage: true },
  { key: "kling-4.0", label: "Kling 4.0 — 1080p, up to 30s", costPerSecond: 4, durations: [5, 10, 15, 30], ratios: ["16:9", "9:16", "1:1", "21:9"], ratioFromImage: true },
  { key: "seedance-2.0-480", label: "Seedance 2.0 — Draft (480p)", costPerSecond: 3, durations: [5, 10, 15], ratios: ["16:9", "9:16", "1:1", "21:9"] },
  { key: "seedance-2.0", label: "Seedance 2.0 — 720p", costPerSecond: 6, durations: [5, 10, 15], ratios: ["16:9", "9:16", "1:1", "21:9"] },
  { key: "seedance-2.5-480", label: "Seedance 2.5 — Long take, draft (480p, up to 30s)", costPerSecond: 6, durations: [5, 10, 15, 30], ratios: ["16:9", "9:16", "1:1", "21:9"] },
  { key: "seedance-2.5", label: "Seedance 2.5 — Long take (720p, up to 30s)", costPerSecond: 12, durations: [5, 10, 15, 30], ratios: ["16:9", "9:16", "1:1", "21:9"] },
  { key: "veo-3.1", label: "Veo 3.1 — Native Audio", costPerSecond: 4, durations: [4, 6, 8], ratios: ["16:9", "9:16"] },
  // HappyWan. Forty-five seconds in one pass with synchronized audio, which
  // is longer than anything else here and the only long take with sound.
  // At 480p a full 45 seconds costs 45 credits, so a new account's welcome
  // grant buys one finished piece rather than four disconnected shots.
  { key: "happywan-480", label: "HappyWan — Long take with audio (480p, up to 45s)", costPerSecond: 1, durations: [5, 10, 15, 30, 45], ratios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"] },
  { key: "happywan-720", label: "HappyWan — 720p with audio, up to 45s", costPerSecond: 2, durations: [5, 10, 15, 30, 45], ratios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"] },
  { key: "happywan-1080", label: "HappyWan — 1080p with audio, up to 45s", costPerSecond: 4, durations: [5, 10, 15, 30, 45], ratios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"] },
  // MiniMax H3 Max. Twelve references, and the only model here that will open
  // on an exact first frame without dropping them — so a chained shot keeps
  // its faces. Four extra aspect ratios, 4:3 and 3:4 among them.
  // endFrame: this model will land the shot on an exact closing frame, which
  // is what the Frame Planner has been producing all along with nowhere to
  // send it. Set only where the endpoint schema actually lists end_image_url —
  // on minimax/h3-max/image-to-video it reads "may be provided alone for
  // end-only keyframe generation". The other families are unflagged because
  // their schemas have not been checked, not because they lack it.
  { key: "minimax-h3-480", label: "MiniMax H3 Max — Draft (480p)", costPerSecond: 1, durations: [5, 10, 15], ratios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], ratioFromImage: true, endFrame: true },
  { key: "minimax-h3", label: "MiniMax H3 Max — Standard (768p)", costPerSecond: 2, durations: [5, 10, 15], ratios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], ratioFromImage: true, endFrame: true },
  { key: "minimax-h3-1080", label: "MiniMax H3 Max — 1080p", costPerSecond: 3, durations: [5, 10, 15], ratios: ["21:9", "16:9", "4:3", "1:1", "3:4", "9:16"], ratioFromImage: true, endFrame: true },
];

/*
  The model a visitor lands on without choosing.

  Was Wan 2.6, which is the fastest and the cheapest per second, and that
  looked like the kind thing to default to. Two problems with it. It is the
  weakest model on the menu: resolution unset, three aspect ratios, no end
  frame. And at the Studio rate it returns about 19 percent after fal and
  Stripe, the thinnest margin we sell, so the path of least resistance was
  also the one that paid least and showed least.

  MiniMax H3 Max at 1080p is the better default on both counts: an explicit
  1080p render, six aspect ratios, end frames, and the best margin in the
  catalog. It costs a creator 3 credits a second against Wan's 2, which is
  the honest trade and the reason the welcome grant has to be large enough
  to cover more than one shot of it.
*/
export const DEFAULT_MODEL = "minimax-h3-1080";

export const modelOf = (key) =>
  GEN_MODELS.find((m) => m.key === key) ?? GEN_MODELS.find((m) => m.key === DEFAULT_MODEL);

// A model only accepts certain lengths. Snap to the nearest one it allows,
// because the server looks the duration up in a table and a value that isn't
// there is rejected rather than rounded.
export function snapDuration(key, seconds) {
  const m = modelOf(key);
  const want = Number(seconds) || m.durations[0];
  return m.durations.reduce((best, d) =>
    Math.abs(d - want) < Math.abs(best - want) ? d : best, m.durations[0]);
}

export function costOf(key, seconds) {
  const m = modelOf(key);
  return m.costPerSecond * snapDuration(key, seconds);
}

/*
  What a new account starts with, and what that actually buys.

  WELCOME_CREDITS has to match WELCOME in api/claim-welcome-credits.js, which
  is the real source: that route grants the credits when somebody first opens
  the generator, and this constant exists only so the copy can say the number
  out loud. scripts/check-welcome.mjs now reads both and fails the build if
  they disagree, so this is no longer a thing to remember.

  This paragraph used to name the default on profiles.credits as the source,
  which was true until the grant moved out of signup on 2026-12-09. That
  default is 0 now and grants nothing. A comment that names the wrong source
  is worse than no comment, because the next person changes the wrong number
  and the check tells them the site is lying without saying why.

  The shot count is computed rather than written down, because it depends on
  DEFAULT_MODEL and would quietly go wrong the next time that changes. At 60
  credits and MiniMax 1080p's 3 a second, it is four five-second shots; swap
  the default to something dearer and the sentence corrects itself.
*/
/*
  PAUSED on 2026-12-15. Flip WELCOME_GRANT_OPEN back to true to resume, and
  flip GRANT_OPEN in api/claim-welcome-credits.js in the same commit:
  scripts/check-welcome.mjs fails the build if the two disagree.

  Why it is off: the grant was costing $20-30 a day at fal and 29 accounts
  had burned the full 60 credits without a single purchase, so it was buying
  usage rather than customers. Nothing is clawed back; balances already
  granted are untouched and still spend normally.

  WELCOME_CREDITS stays 60 rather than dropping to 0 because it is the
  advertised figure, not the switch, and the number to restore should not
  have to be remembered. Every place that says it out loud is gated on the
  flag below, so while this is false the site makes no offer at all. The
  check exists because the one unacceptable state is advertising credits
  that no longer arrive.
*/
export const WELCOME_GRANT_OPEN = false;

export const WELCOME_CREDITS = 60;

export function welcomeShots(seconds = 5) {
  return Math.floor(WELCOME_CREDITS / costOf(DEFAULT_MODEL, seconds));
}

/*
  The model's name without its tagline. Labels read "HappyWan — 720p with
  audio, up to 45s", which is right in a dropdown and wrong in a sentence.
  This gives "HappyWan", so prose can name a model without swallowing its
  description or an em-dash.
*/
export const shortLabel = (key) => modelOf(key).label.split("\u2014")[0].trim();

/*
  The best take somebody can still run on the credits they have.

  Used by the out-of-credits panel to offer a way forward that costs nothing,
  because somebody who is 30 credits short of a 45-second clip can almost
  always still make a 10-second one, and telling them so is more useful than
  three buttons that all ask for a card.

  Their current model first, at the longest length it allows within the
  balance, because that is the model they chose. Only if nothing on it fits
  does this look elsewhere, and then at the cheapest model per second that
  fits, which is the one most likely to leave them room to try twice.

  Returns null when the balance cannot buy the shortest take of the cheapest
  model, which is the only case where there is genuinely nothing to suggest.
*/
export function affordableTake(key, balance) {
  if (!Number.isFinite(balance) || balance <= 0) return null;

  const longestWithin = (m) => {
    const fits = m.durations.filter((d) => costOf(m.key, d) <= balance);
    return fits.length ? Math.max(...fits) : null;
  };

  const current = modelOf(key);
  const onCurrent = longestWithin(current);
  if (onCurrent !== null) {
    return { key: current.key, seconds: onCurrent, cost: costOf(current.key, onCurrent) };
  }

  const options = GEN_MODELS
    .map((m) => {
      const seconds = longestWithin(m);
      return seconds === null ? null : { key: m.key, seconds, cost: costOf(m.key, seconds), cps: m.costPerSecond };
    })
    .filter(Boolean);
  if (!options.length) return null;

  const cheapest = options.reduce((best, o) => (o.cps < best.cps ? o : best), options[0]);
  return { key: cheapest.key, seconds: cheapest.seconds, cost: cheapest.cost };
}
