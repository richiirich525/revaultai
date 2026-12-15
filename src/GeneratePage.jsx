import { useState, useEffect, useRef } from "react";
import BuyCreditsSection from "./BuyCreditsSection.jsx";
import PromoteDraft from "./PromoteDraft.jsx";
import PartTwo, { ContinuesLine } from "./PartTwo.jsx";
import ShotPresets from "./ShotPresets.jsx";
import TakeDebugger from "./TakeDebugger.jsx";
import VaultRefPicker from "./VaultRefPicker.jsx";
import { refsToSend } from "./VaultRefPicker.jsx";
import { track } from "./lib/analytics.js";
import { humanFailure } from "./lib/genErrors.js";
import { startProgress, postJson, PROMPT_STAGES } from "./lib/slowTask.js";
import { fetchProfile } from "./lib/profiles.js";
import { getSessionToken } from "./lib/session.js";
import { GEN_MODELS, DEFAULT_MODEL, welcomeShots, WELCOME_CREDITS, WELCOME_GRANT_OPEN, modelOf, snapDuration } from "./lib/genModels.js";
import { saveDraft, loadDraft } from "./lib/genDraft.js";
import OutOfCredits from "./OutOfCredits.jsx";
import { supabase } from "./lib/supabase.js";
import { URL_FRESH_MS, signGenerationUrls } from "./lib/videoUrls.js";

/*
  GeneratePage — RevaultAI
  Extracted from App.jsx.
*/

export default function GeneratePage({ user, profile, notify, setPage, setGenSubmission, setProfile, genPrefill, setGenPrefill, setApPrefill, activeProject, openAuth }) {
  /*
    One named event when the tool is opened, so a creator who reaches it and
    leaves can be counted. This is not pageview capture: it is four hand-
    written events on four creation tools, which is what section 2 of the
    privacy policy means by an explicitly recorded product event. There is
    no automatic capture anywhere, and an anonymous visitor still gets no
    profile, because person_profiles is set to identified_only.
  */
  useEffect(() => { track("generate_opened"); }, []);

  /*
    The welcome credits, handed over here rather than at signup.

    This is the moment of intent: somebody who opens the generator is going to
    try something, and somebody who never opens it was never going to. Granting
    here costs a real creator nothing and costs us nothing for the roughly
    86 percent who sign up and never come back, and it gave every spam account
    in the 2026-12-08 waves 60 credits for doing nothing at all.

    The guard is deliberately "no credits", not "new account". Somebody who
    has spent their 60 also has none, and the route refuses them because their
    account already carries a welcome row. Three guards sit behind this call
    and the one that actually holds is a unique index, so two tabs opened at
    once end with one grant rather than two.
  */
  const claimed = useRef(false);
  useEffect(() => {
    if (claimed.current) return;
    if (!user || !profile || (profile.credits ?? 0) > 0) return;
    claimed.current = true;
    const live = { current: true };
    (async () => {
      try {
        const token = await getSessionToken();
        const r = await fetch("/api/claim-welcome-credits", {
          method: "POST",
          headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        });
        const j = await r.json().catch(() => ({}));
        if (!live.current) return;
        if (j.reason === "held") {
          /*
            The account confirmed its own email faster than a person can, so
            the grant waits an hour. Say when, not why: somebody caught by
            this needs to know their credits are coming and roughly when, and
            the handful of real people it catches are better served by a time
            than by an explanation of a rule they did not break on purpose.
          */
          notify(`Your ${WELCOME_CREDITS} free credits are on the way. They will be on your balance in about ${j.minutes} ${j.minutes === 1 ? "minute" : "minutes"}.`);
          return;
        }
        if (!j.granted) return;
        setProfile((prev) => (prev ? { ...prev, credits: j.credits } : prev));
        notify(`${j.credits} credits added. That is ${welcomeShots()} five-second shots at 1080p, on us.`);
      } catch { /* the balance simply stays as it was */ }
    })();
    return () => { live.current = false; };
  }, [user, profile, setProfile, notify]);

 const IMAGE_MODELS = [
    { key: "seedream-5.0", label: "Seedream 5.0 — Fast", credits: 1 },
    { key: "nano-banana-2", label: "Nano Banana 2 — Consistent characters", credits: 2 },
  ];
  const [imgPrompt, setImgPrompt] = useState("");
  const [imgModel, setImgModel] = useState("seedream-5.0");
  const [imgGenBusy, setImgGenBusy] = useState(false);
  /*
    The draft, restored.

    Buying credits means leaving for Stripe, which tears down this component.
    Without this, somebody who ran out of credits mid-prompt came back to an
    empty box, having just paid for the credits to run the thing they had
    written. The out-of-credits panel tells them the prompt is saved; this is
    what makes that sentence true.

    Read as initial state rather than in an effect, so the first paint already
    has their words in it and nothing re-renders to put them there. A shot
    handed over from another page always wins, because that is a choice the
    person just made and a draft is only the last thing they happened to type.

    The lazy initializer runs once, so localStorage is read once per mount
    rather than on every render.
  */
  const [draft0] = useState(() => (genPrefill ? null : loadDraft()));
  // A retired model or a length this model does not accept cannot reach the
  // form: modelOf falls back to the default, snapDuration moves to the
  // nearest allowed length, and an unsupported ratio is dropped. So a stale
  // draft cannot put the form into a state the server would reject.
  const draftModel = draft0 ? modelOf(draft0.model).key : DEFAULT_MODEL;

  const [prompt, setPrompt] = useState(draft0?.prompt ?? "");
  // Was a second, hardcoded default that quietly disagreed with genModels.
  const [model, setModel] = useState(draftModel);
  const [duration, setDuration] = useState(() =>
    draft0?.duration ? snapDuration(draftModel, draft0.duration) : 5);
  const [aspect, setAspect] = useState(() =>
    draft0?.aspect && modelOf(draftModel).ratios.includes(draft0.aspect) ? draft0.aspect : "16:9");
  const [vaultRefIds, setVaultRefIds] = useState([]);
  // A shot handed over from the Scene Breakdown page.
  useEffect(() => {
    if (!genPrefill) return;
    setPrompt(genPrefill.prompt || "");
    const MAP = { veo: "veo-3.1", kling: "kling-3.0", wan: "wan-2.6", seedance: "seedance-2.5" };
    const mapped = genPrefill.generateModelKey || MAP[genPrefill.modelKey];
    if (mapped) setModel(mapped);
    if (genPrefill.aspectRatio) setAspect(genPrefill.aspectRatio);
    /*
      A starting frame handed over from another page. This line was missing:
      EndFrame's "Start the next shot here" has always sent imageUrl, nothing
      here read it, and the notice below still said the shot was loaded. The
      next take then generated from the prompt alone, with no error anywhere.
      The URL is the stored R2 address, the same form the chain scrubber
      sets, and generate-video signs it before fal sees it.
    */
    if (genPrefill.imageUrl) { setImageUrl(genPrefill.imageUrl); setImageName(genPrefill.imageName || "a frame you chose"); }
    // The cast of the take being continued, so it does not have to be re-picked.
    if (Array.isArray(genPrefill.vaultRefIds)) setVaultRefIds(genPrefill.vaultRefIds.filter((v) => typeof v === "string"));
    if (genPrefill.endImageUrl) { setEndImageUrl(genPrefill.endImageUrl); setEndImageName(genPrefill.endImageName || "a frame you chose"); }
    specRef.current = genPrefill.filmSpecId ? { id: genPrefill.filmSpecId, version: genPrefill.filmSpecVersion ?? 1 } : null;
    slotRef.current = genPrefill.coverageSlotId ?? null;
    promoRef.current = genPrefill.promotedFrom ?? null;
    continuesRef.current = genPrefill.continuesFrom ?? null;
    locRef.current = genPrefill.locationUrl ? { url: genPrefill.locationUrl, name: genPrefill.locationName ?? null } : null;
    if (genPrefill.generateModelKey) setModel(genPrefill.generateModelKey);
    if (genPrefill.duration) setDuration(Number(genPrefill.duration));
    setGenPrefill?.(null);
    notify(genPrefill.prompt ? "Shot loaded — check the model and duration, then Generate." : "Model selected — write your prompt and Generate.");
  }, [genPrefill]);

  /*
    The shot that cost more than the balance, held so the panel about it can
    stay on screen. Set by the pre-flight below and by a 402 from the server,
    cleared when the person dismisses it or when their balance covers the
    shot, which is what makes it disappear by itself after a purchase.
  */
  const [shortBy, setShortBy] = useState(null);   // { cost, balance } or null
  /*
    Whether a shot has gone through in this session. Used for the quieter
    version of the panel, which appears under the result when the balance will
    not cover the same shot again. Gated on this rather than on the balance
    alone, so somebody arriving with an empty wallet is not greeted by it
    before they have done anything.
  */
  const [ranAShot, setRanAShot] = useState(false);
  const [spentHidden, setSpentHidden] = useState(false);

  // The draft, kept current as they work. saveDraft treats an empty prompt as
  // no draft, so a successful generation clearing the box clears storage too.
  useEffect(() => {
    saveDraft({ prompt, model, duration, aspect });
  }, [prompt, model, duration, aspect]);

  const specRef = useRef(null);
  const slotRef = useRef(null);
  const promoRef = useRef(null);
  // The take a Part 2 continues. Cleared once that shot has been submitted,
  // so the next unrelated generation is not recorded as a sequel too.
  const continuesRef = useRef(null);
  const locRef = useRef(null);
  const [pbOpen, setPbOpen] = useState(false);
  const [pbIdea, setPbIdea] = useState("");
  const [pbModel, setPbModel] = useState("veo");
  const [pbStyle, setPbStyle] = useState("none");
  const [pbStrength, setPbStrength] = useState("balanced");
  const [pbLoading, setPbLoading] = useState(false);
  const [pbProgress, setPbProgress] = useState("");
  const [pbResult, setPbResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [vaultNames, setVaultNames] = useState([]);

  useEffect(() => {
    (async () => {
      if (!user?.id) { setVaultNames([]); return; }
      const { data } = await supabase.from("vault_entries").select("name, kind");
      setVaultNames(data ?? []);
    })();
  }, [user?.id]);
  useEffect(() => {
    const m = GEN_MODELS.find((x) => x.key === model);
    if (m && !m.durations.includes(duration)) setDuration(m.durations[0]);
    if (m && m.ratios && !m.ratios.includes(aspect)) setAspect(m.ratios[0]);
  }, [model]);
  const [submitting, setSubmitting] = useState(false);
  const [imageUrl, setImageUrl] = useState(null);
  /*
    The frame the shot should END on. The Frame Planner has described this for
    every shot since it shipped and there was nowhere to send it; MiniMax takes
    it as end_image_url, and will take it on its own without a start frame.
  */
  const [endImageUrl, setEndImageUrl] = useState(null);
  const [endImageName, setEndImageName] = useState("");
  const [endBusy, setEndBusy] = useState(false);
  const [imageName, setImageName] = useState("");
  const [imageBusy, setImageBusy] = useState(false);
  // Credits are spent server-side, so the balance held in state goes stale the
  // moment a generation starts. Refresh it after every spend: leaving it stale
  // shows the wrong number and also trips handleGenerate's own pre-flight
  // check, which refuses to generate against a balance it thinks is short.
  async function refreshCredits() {
    if (!user) return;
    try {
      const { data } = await fetchProfile(user.id);
      if (data) setProfile(data);
    } catch (err) {
      // Cosmetic only — never let a failed refresh break the caller.
      console.warn("[RevaultAI] Could not refresh credit balance:", err.message);
    }
  }
  async function handleGenerateImage() {
    if (!imgPrompt.trim()) { notify("Describe the image you want."); return; }
    setImgGenBusy(true);
    try {
      const token = await getSessionToken();
      const r = await fetch("/api/generate-image", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: imgPrompt, model: imgModel }),
      });
      const j = await r.json().catch(() => ({}));
      if (r.status === 402) {
        /*
          Not the panel. It is built around a take: it offers a shorter clip
          and counts how many more shots a pack buys, and neither sentence is
          true of a one-credit still. So this says the number instead, which
          the old message did not.
        */
        const imgCost = IMAGE_MODELS.find((m) => m.key === imgModel)?.credits ?? 1;
        notify(`That image costs ${imgCost} credits and you have ${profile?.credits ?? 0}. Top up from the panel above.`);
        refreshCredits();
        setImgGenBusy(false);
        return;
      }
      if (!r.ok || !j.imageUrl) { notify(j.error || "Image generation failed."); setImgGenBusy(false); return; }
      setImageUrl(j.imageUrl);
      setImageName("Generated: " + imgPrompt.slice(0, 40));
      refreshCredits();
    } catch (err) {
      notify("Image generation failed: " + err.message);
    }
    setImgGenBusy(false);
  }
  /*
    Upload a closing frame. Same two-step presigned PUT as the start frame;
    kept separate only because the busy flags and the labels differ.
  */
  async function handleEndImagePick(file) {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { notify("Image must be JPG, PNG, or WebP."); return; }
    if (file.size > 10 * 1024 * 1024) { notify("Image must be under 10 MB."); return; }
    setEndBusy(true);
    try {
      const token = await getSessionToken();
      const r = await fetch("/api/get-upload-url", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ fileType: file.type }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.uploadUrl) { notify(j.error || "Could not prepare the image upload."); setEndBusy(false); return; }
      await new Promise((resolve, reject) => {
        const x = new XMLHttpRequest();
        x.open("PUT", j.uploadUrl);
        x.setRequestHeader("Content-Type", file.type);
        x.addEventListener("load", () => (x.status >= 200 && x.status < 300) ? resolve() : reject(new Error("Upload failed (" + x.status + ")")));
        x.addEventListener("error", () => reject(new Error("Network error during upload")));
        x.send(file);
      });
      setEndImageUrl(j.videoPublicUrl);
      setEndImageName(file.name);
    } catch (err) {
      notify("Closing frame upload failed: " + err.message);
    }
    setEndBusy(false);
  }

  async function handleImagePick(file) {
    if (!file) return;
    if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { notify("Image must be JPG, PNG, or WebP."); return; }
    if (file.size > 10 * 1024 * 1024) { notify("Image must be under 10 MB."); return; }
    setImageBusy(true);
    try {
      const token = await getSessionToken();
      const r = await fetch("/api/get-upload-url", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ fileType: file.type }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.uploadUrl) { notify(j.error || "Could not prepare the image upload."); setImageBusy(false); return; }
      await new Promise((resolve, reject) => {
        const x = new XMLHttpRequest();
        x.open("PUT", j.uploadUrl);
        x.setRequestHeader("Content-Type", file.type);
        x.addEventListener("load", () => (x.status >= 200 && x.status < 300) ? resolve() : reject(new Error("Upload failed (" + x.status + ")")));
        x.addEventListener("error", () => reject(new Error("Network error during upload")));
        x.send(file);
      });
      setImageUrl(j.videoPublicUrl);
      setImageName(file.name);
    } catch (err) {
      notify("Image upload failed: " + err.message);
    }
    setImageBusy(false);
  }
  const [gens, setGens] = useState([]);
  const [videoUrls, setVideoUrls] = useState({});
  const [videoUrlFails, setVideoUrlFails] = useState({});   // id -> why playback is unavailable
  const videoUrlsRef = useRef({});
  const videoSignedAtRef = useRef({});   // id -> when its link was signed
  const [chainFor, setChainFor] = useState(null);      // generation id being scrubbed
  const [chainTime, setChainTime] = useState(0);
  const [chainMax, setChainMax] = useState(0);
  const [chainBusy, setChainBusy] = useState(false);
  const chainVideoRef = useRef(null);

  function openChain(g) {
    if (!videoUrls[g.id]) { notify(videoUrlFails[g.id] || "Still preparing playback for that clip — try again in a moment."); return; }
    setChainFor(chainFor === g.id ? null : g.id);
    setChainTime(0);
    setChainMax(0);
  }

  // Grab the frame currently shown in the scrub video, upload it to R2, and
  // set it as the starting frame for the next generation.
  async function useFrame() {
    const v = chainVideoRef.current;
    if (!v) return;
    setChainBusy(true);
    try {
      const canvas = document.createElement("canvas");
      canvas.width = v.videoWidth;
      canvas.height = v.videoHeight;
      if (!canvas.width || !canvas.height) throw new Error("Couldn't read that frame — try again once the clip has loaded.");
      canvas.getContext("2d").drawImage(v, 0, 0, canvas.width, canvas.height);

      const blob = await new Promise((resolve, reject) => {
        try {
          canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Couldn't capture the frame."))), "image/jpeg", 0.92);
        } catch {
          reject(new Error("This clip can't be read into a frame — the storage bucket needs GET allowed in its CORS policy."));
        }
      });

      const token = await getSessionToken();
      const r = await fetch("/api/get-upload-url", {
        method: "POST",
        headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ fileType: "image/jpeg" }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.uploadUrl) throw new Error(j.error || "Could not prepare the upload.");

      await new Promise((resolve, reject) => {
        const x = new XMLHttpRequest();
        x.open("PUT", j.uploadUrl);
        x.setRequestHeader("Content-Type", "image/jpeg");
        x.addEventListener("load", () => (x.status >= 200 && x.status < 300) ? resolve() : reject(new Error("Upload failed (" + x.status + ")")));
        x.addEventListener("error", () => reject(new Error("Network error during upload")));
        x.send(blob);
      });

      setImageUrl(j.videoPublicUrl);
      setImageName("Frame at " + chainTime.toFixed(1) + "s");
      setChainFor(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
      notify("Frame set as your starting frame — write the next shot.");
    } catch (err) {
      notify(err.message || "Could not use that frame.");
    }
    setChainBusy(false);
  }
  const COST = (GEN_MODELS.find((m) => m.key === model)?.costPerSecond ?? 1) * duration;
  // Read off the catalog so the headline cannot drift from the price table.
  const RATES = GEN_MODELS.map((m) => m.costPerSecond);
  const MIN_CPS = Math.min(...RATES);
  const MAX_CPS = Math.max(...RATES);

  async function loadGens() {
    if (!user?.id) return;
    const { data } = await supabase
      .from("generations")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(20);
    const items = data ?? [];
    setGens(items);

    // Sign the playback links we don't have yet, in one request. This used to
    // be a sequential loop that read the session token and called the API once
    // per clip, so twenty clips meant twenty round trips end to end.
    // This page captures frames from the players rendered in the list, so it
    // can't sign on demand the way the Takes page does. Instead each poll
    // refreshes any link old enough to be near expiry.
    const now = Date.now();
    const wanted = items.filter((g) => {
      if (g.status !== "complete" || !g.video_url) return false;
      if (!videoUrlsRef.current[g.id]) return true;
      return now - (videoSignedAtRef.current[g.id] ?? 0) > URL_FRESH_MS;
    });
    if (wanted.length > 0) {
      try {
        const { urls: got, failed } = await signGenerationUrls(wanted.map((g) => g.id));
        const keys = Object.keys(got);
        if (keys.length > 0) {
          videoUrlsRef.current = { ...videoUrlsRef.current, ...got };
          for (const id of keys) videoSignedAtRef.current[id] = Date.now();
          setVideoUrls(videoUrlsRef.current);
        }
        setVideoUrlFails((f) => {
          const next = { ...f, ...failed };
          for (const id of Object.keys(got)) delete next[id];
          return next;
        });
      } catch { /* retry on the next poll */ }
    }
  }

  useEffect(() => {
    loadGens();
    const t = setInterval(loadGens, 8000);
    return () => clearInterval(t);
  }, [user?.id]);

  const [editing, setEditing] = useState(null);
  const EDIT_ACTIONS = {
    "upscale-1080p": { label: "Upscale to 1080p", perSec: 2, adds: 0 },
    "upscale-4k": { label: "Upscale to 4K", perSec: 6, adds: 0 },
    "extend-5": { label: "Extend by 5s", perSec: 3, adds: 5 },
    "extend-10": { label: "Extend by 10s", perSec: 3, adds: 10 },
    "lipsync": { label: "Lip Sync", perSec: 2, adds: 0, skipConfirm: true },
  };
  const [lipsyncFor, setLipsyncFor] = useState(null);
  const [audioBusy, setAudioBusy] = useState(false);
  async function handleAudioPick(gen, file) {
    if (!file) return;
    if (!/^audio\//.test(file.type)) { notify("Please choose an audio file (MP3, WAV, M4A, AAC, OGG)."); return; }
    if (file.size > 20 * 1024 * 1024) { notify("Audio must be under 20 MB."); return; }
    const secs = gen.duration_seconds || 5;
    if (!window.confirm(`Lip Sync — ${2 * secs} credits. Continue?`)) return;
    setAudioBusy(true);
    try {
      const token = await getSessionToken();
      const r = await fetch("/api/get-upload-url", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ fileType: file.type }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.uploadUrl) { notify(j.error || "Could not prepare the audio upload."); setAudioBusy(false); return; }
      await new Promise((resolve, reject) => {
        const x = new XMLHttpRequest();
        x.open("PUT", j.uploadUrl);
        x.setRequestHeader("Content-Type", file.type);
        x.addEventListener("load", () => (x.status >= 200 && x.status < 300) ? resolve() : reject(new Error("Upload failed (" + x.status + ")")));
        x.addEventListener("error", () => reject(new Error("Network error during upload")));
        x.send(file);
      });
      await handleEdit(gen, "lipsync", { audioUrl: j.videoPublicUrl });
      setLipsyncFor(null);
    } catch (err) {
      notify("Audio upload failed: " + err.message);
    }
    setAudioBusy(false);
  }
  async function handleEdit(gen, action, extra = {}) {
    const a = EDIT_ACTIONS[action];
    const secs = gen.duration_seconds || 5;
    const cost = a.perSec * (secs + a.adds);
    if (!a.skipConfirm && !window.confirm(`${a.label} — ${cost} credits. Continue?`)) return;
    setEditing(gen.id);
    try {
      const token = await getSessionToken();
      const res = await fetch("/api/edit-video", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ action, generationId: gen.id, ...extra }),
      });
      const j = await res.json().catch(() => ({}));
      if (res.status === 402) {
        // The same panel as a refused generation. An edit is billed in credits
        // per second like everything else, so the arithmetic on it holds.
        setShortBy({ cost, balance: profile?.credits ?? null });
        refreshCredits();
        notify(j.error || "Not enough credits for that edit.");
        setEditing(null);
        return;
      }
      if (!res.ok) { notify(j.error || "Could not start edit."); setEditing(null); return; }
      notify(a.label + " started — it usually takes a few minutes.");
      setEditing(null);
      loadGens();
      refreshCredits();
    } catch (err) {
      notify("Could not start edit: " + err.message);
      setEditing(null);
    }
  }
  async function handleDownload(gen) {
    try {
      const token = await getSessionToken();
      const r = await fetch("/api/get-video-url", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ type: "generation", id: gen.id }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || !j.url) { notify(j.error || "Could not prepare the download."); return; }
      window.location.href = j.url;
    } catch (err) {
      notify("Could not prepare the download: " + err.message);
    }
  }
  const PB_MODELS = [["veo","Veo"],["kling","Kling"],["runway","Runway"],["wan","Wan"],["hailuo","Hailuo"],["seedance","Seedance"]];
  const PB_STYLES = [["none","No preset"],["anamorphic-70s","70s Anamorphic"],["neo-noir","Neo-Noir"],["imax-70","IMAX 70mm"],["doc-16mm","Doc 16mm"],["technicolor","Technicolor"],["realtime-engine","Real-Time Engine"]];
  const PB_STRENGTHS = [["subtle","Subtle"],["balanced","Balanced"],["heavy","Heavy"]];

  async function loadHistory() {
    if (!user?.id) return;
    const { data } = await supabase
      .from("prompt_history")
      .select("id, title, prompt, style, created_at")
      .order("created_at", { ascending: false })
      .limit(8);
    setHistory(data ?? []);
  }
  useEffect(() => { loadHistory(); }, [user?.id]);

  async function handleBuildPrompt() {
    if (pbIdea.trim().length < 3) { notify("Describe your idea in a few more words."); return; }
    setPbLoading(true);
    setPbResult(null);
    const stopProgress = startProgress(PROMPT_STAGES, setPbProgress);
    try {
      const headers = { "Content-Type": "application/json" };
      try {
        const token = await getSessionToken();
        if (token) headers["Authorization"] = "Bearer " + token;
      } catch { /* anonymous is fine */ }
      const out = await postJson("/api/build-prompt", {
        headers,
        timeoutMs: 90000,
        body: { idea: pbIdea, model: pbModel, style: pbStyle, strength: pbStrength, aspectRatio: aspect, projectId: activeProject?.id ?? null },
      });
      const data = out.data;
      if (!out.ok) { notify(out.error || data.error || "Could not build the prompt."); return; }
      setPbResult(data);
      loadHistory();
    } catch (err) {
      notify("Could not reach the prompt builder.");
    } finally {
      stopProgress();
      setPbProgress("");
      setPbLoading(false);
    }
  }

  function applyPrompt(text) {
    setPrompt(text);
    setPbOpen(false);
    setPbResult(null);
    notify("Prompt loaded — edit it or hit Generate.");
  }

  // Preflight — reads signals we already have. No API call, no delay.
  const preflight = (() => {
    const m = GEN_MODELS.find((x) => x.key === model);
    const words = prompt.trim().split(/\s+/).filter(Boolean).length;
    const balance = profile?.credits ?? 0;
    const lower = prompt.toLowerCase();
    const mentioned = vaultNames.filter((v) => v.name && lower.includes(v.name.toLowerCase()));
    const items = [];

    items.push(
      words === 0
        ? { s: "bad", t: "Prompt", d: "Nothing to generate yet." }
        : words < 15
        ? { s: "warn", t: "Prompt", d: `${words} words — short prompts leave most of the shot to the model. 40–100 is the useful range.` }
        : { s: "ok", t: "Prompt", d: `${words} words.` }
    );

    items.push(
      m && m.durations.includes(duration)
        ? { s: "ok", t: "Model & duration", d: `${m.label} at ${duration}s.` }
        : { s: "bad", t: "Model & duration", d: "That duration isn't supported by this model." }
    );

    const ratios = m?.ratios ?? ["16:9"];
    items.push(
      ratios.includes(aspect)
        ? { s: "ok", t: "Aspect ratio", d: aspect + (aspect === "9:16" ? " — vertical, ready for Reels and TikTok." : "") }
        : { s: "bad", t: "Aspect ratio", d: `${m?.label ?? "This model"} doesn't support ${aspect}. Pick ${ratios.join(" or ")}.` }
    );

    items.push(
      balance >= COST
        ? { s: "ok", t: "Credits", d: `${COST} needed, ${balance} available.` }
        : { s: "bad", t: "Credits", d: `${COST} needed, ${balance} available. Top up at the top of this page.` }
    );

    items.push(
      imageUrl
        ? { s: "ok", t: "Starting frame", d: "Attached — the model inherits your composition instead of inventing one." }
        : { s: "info", t: "Starting frame", d: "None attached. Optional, but a still gives you far more control over how the shot opens." }
    );

    if (vaultRefIds.length > 0) {
      const sending = refsToSend(model, imageUrl, vaultRefIds);
      items.push(
        sending.length === vaultRefIds.length
          ? { s: "ok", t: "Reference photos", d: `${sending.length} will be sent${imageUrl ? ", alongside your starting frame" : ""}.` }
          : sending.length === 0
          ? { s: "warn", t: "Reference photos", d: `${vaultRefIds.length} chosen, none will be sent — ${imageUrl ? "this model drops reference photos when a starting frame is attached. Remove the frame, or switch to a MiniMax tier, which keeps both." : "this model cannot use reference photos."}` }
          : { s: "warn", t: "Reference photos", d: `${vaultRefIds.length} chosen, only ${sending.length} will be sent — this model accepts fewer.` }
      );
    }

    if (vaultNames.length > 0) {
      items.push(
        mentioned.length > 0
          ? { s: "ok", t: "Vault", d: `${mentioned.map((v) => v.name).join(", ")} named in the prompt — check the locked description is in there too.` }
          : { s: "info", t: "Vault", d: "No vault entries named in this prompt. If a saved character or location is in this shot, paste their locked description in." }
      );
    }

    const blocking = items.filter((i) => i.s === "bad").length;
    const warnings = items.filter((i) => i.s === "warn").length;
    return { items, blocking, warnings, ready: blocking === 0 };
  })();

  async function handleGenerate() {
    /*
      Each of these three turns away somebody who meant to generate, and
      none of them leaves a trace anywhere else: the generations table only
      ever learns about jobs that were actually submitted. Someone who wrote
      a prompt and bounced off an empty balance is invisible to SQL and is
      exactly who we need to be able to count.
    */
    if (!user) { track("generation_blocked", { reason: "not_signed_in", model }); notify("Sign in to generate."); return; }
    if (!prompt.trim()) { track("generation_blocked", { reason: "no_prompt", model }); notify("Write a prompt first."); return; }
    // Only stop when the balance is actually known to be short. An unloaded
    // profile is not an empty wallet, and blocking on it costs a written prompt.
    if (profile && typeof profile.credits === "number" && profile.credits < COST) {
      track("generation_blocked", { reason: "insufficient_credits", model, cost: COST, balance: profile.credits });
      // A panel rather than a toast: this needs to still be here when they
      // come back from Stripe, and it needs something to press.
      setShortBy({ cost: COST, balance: profile.credits });
      return;
    }
    setSubmitting(true);
    try {
      const token = await getSessionToken();
      const res = await fetch("/api/generate-video", {
        method: "POST",
        headers: { "Authorization": "Bearer " + token, "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim(), model, duration, aspectRatio: aspect, imageUrl: imageUrl || undefined, endImageUrl: endImageUrl || undefined, projectId: activeProject?.id ?? null, filmSpecId: specRef.current?.id ?? null, filmSpecVersion: specRef.current?.version ?? null, vaultRefIds: refsToSend(model, imageUrl, vaultRefIds), coverageSlotId: slotRef.current, promotedFrom: promoRef.current, continuesFrom: continuesRef.current, locationUrl: locRef.current?.url ?? null, locationName: locRef.current?.name ?? null }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        // A refusal here writes no generations row either, so this is the
        // other failure SQL cannot see. A job that WAS submitted needs no
        // event: it is a row, with its own status.
        track("generation_refused", { model, duration, status: res.status, reason: String(j.error || "unknown").slice(0, 120) });
        /*
          402 is the server's own credit check, and it is the one that counts:
          the pre-flight above reads a profile that may be seconds stale, and
          two tabs generating at once will both pass it. Same panel, so the
          answer looks the same wherever the refusal came from.
        */
        if (res.status === 402) {
          /*
            The profile in hand said there was enough, or the pre-flight would
            have caught this. So it is stale: another tab spent the credits,
            or a job that was still settling has now been billed. Re-read
            before the panel does its arithmetic, and keep a toast for the
            moment in between, because a refusal that shows nothing at all is
            worse than a brief one that shows a sentence.
          */
          setShortBy({ cost: COST, balance: profile?.credits ?? null });
          refreshCredits();
          notify(j.error || "Not enough credits for this shot.");
          setSubmitting(false);
          return;
        }
        notify(j.error || "Could not start generation.");
        setSubmitting(false);
        return;
      }
      continuesRef.current = null;
      setRanAShot(true);
      notify("Generation started — it usually takes a few minutes.");
      setPrompt("");
      setImageUrl(null);
      setEndImageUrl(null);
      setEndImageName("");
      setImageName("");
      setSubmitting(false);
      loadGens();
      refreshCredits();
    } catch (err) {
      notify("Could not start generation: " + err.message);
      setSubmitting(false);
    }
  }

  return (
    <div className="page">
      <div className="page-hdr">
        <div className="page-hdr-eyebrow">Create</div>
        <div className="page-hdr-title">Generate</div>
        <div className="page-hdr-sub">
          Turn a prompt into a film clip. Models cost {MIN_CPS} to {MAX_CPS} credits a second, and you see the
          exact price for your shot before you generate it.
        </div>
      </div>
      <section className="section">
        {user && (
          <div style={{ maxWidth: 680, margin: "0 auto" }}>
            <BuyCreditsSection user={user} profile={profile} notify={notify} />
          </div>
        )}
        {!user ? (
          /*
            This used to be the sentence alone, with nothing to press, on the
            page the homepage and the model pages all send people to. The
            account is free and the credits arrive on opening this page, so
            the button says so rather than asking them to sign in to find out.
          */
          <div className="empty-state">
            <div className="empty-text" style={{ marginBottom: 18 }}>
              {WELCOME_GRANT_OPEN
                ? `${WELCOME_CREDITS} free credits when you open the generator. No card.`
                : "Create an account to start generating."}
            </div>
            <button className="btn-primary" onClick={() => openAuth?.("signup")}>
              Create free account
            </button>
            <div style={{ marginTop: 14, fontSize: 12, color: "var(--muted)" }}>
              Already have one?{" "}
              <button
                onClick={() => openAuth?.("signin")}
                style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer",
                         font: "inherit", padding: 0 }}
              >
                Sign in
              </button>
            </div>
          </div>
        ) : (
          <div className="gen-form">
            <div style={{ marginBottom: 12 }}>
              <button
                type="button"
                onClick={() => setPbOpen((o) => !o)}
                style={{ background: "none", border: "none", color: "var(--accent)", cursor: "pointer", fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase", padding: 0 }}
              >
                {pbOpen ? "\u2013 Hide prompt builder" : "+ Need a prompt? Build one"}
              </button>
            </div>

            {pbOpen && (
              <div style={{ border: "1px solid var(--border)", borderRadius: 6, padding: 20, marginBottom: 16, background: "var(--bg3)" }}>
                <textarea
                  rows={3}
                  maxLength={500}
                  value={pbIdea}
                  onChange={(e) => setPbIdea(e.target.value)}
                  placeholder="A lighthouse keeper walks out at dawn as the storm finally breaks"
                  style={{ width: "100%", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 4, padding: "12px 14px", fontFamily: "'DM Mono', monospace", fontSize: 12, color: "var(--text)", lineHeight: 1.7, resize: "vertical", boxSizing: "border-box", marginBottom: 14 }}
                />
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
                  <select className="gen-model-select" value={pbModel} onChange={(e) => setPbModel(e.target.value)}>
                    {PB_MODELS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                  <select className="gen-model-select" value={pbStyle} onChange={(e) => setPbStyle(e.target.value)}>
                    {PB_STYLES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                  </select>
                  {pbStyle !== "none" && (
                    <select className="gen-model-select" value={pbStrength} onChange={(e) => setPbStrength(e.target.value)}>
                      {PB_STRENGTHS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
                    </select>
                  )}
                  <button className="gen-button" onClick={handleBuildPrompt} disabled={pbLoading}>
                    {pbLoading ? (pbProgress || "Building...") : "Build prompt"}
                  </button>
                </div>

                {pbResult && (
                  <div style={{ border: "1px solid var(--accent)", borderRadius: 4, padding: 16, background: "var(--bg)" }}>
                    <div style={{ fontFamily: "'Syne', sans-serif", fontSize: 14, fontWeight: 700, color: "var(--text)", marginBottom: 10 }}>{pbResult.built.title}</div>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--muted)", lineHeight: 1.9, marginBottom: 12 }}>{pbResult.built.prompt}</div>
                    {pbResult.applied && (
                      <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "var(--muted)", lineHeight: 1.8, borderTop: "1px solid var(--border)", paddingTop: 10, marginBottom: 12, opacity: 0.8 }}>
                        <strong style={{ color: "var(--accent)" }}>{pbResult.applied.style} ({pbResult.applied.strength}):</strong> {pbResult.applied.directives}
                      </div>
                    )}
                    <button className="gen-button" onClick={() => applyPrompt(pbResult.built.prompt)}>Use this prompt</button>
                  </div>
                )}

                {history.length > 0 && (
                  <div style={{ marginTop: 16, borderTop: "1px solid var(--border)", paddingTop: 14 }}>
                    <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, letterSpacing: "0.16em", color: "var(--muted)", textTransform: "uppercase", marginBottom: 10 }}>Recent prompts</div>
                    {history.map((h) => (
                      <div
                        key={h.id}
                        onClick={() => applyPrompt(h.prompt)}
                        style={{ padding: "8px 10px", borderRadius: 4, cursor: "pointer", fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--muted)", lineHeight: 1.6 }}
                        onMouseEnter={(e) => { e.currentTarget.style.background = "var(--bg)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; }}
                        title="Click to use this prompt"
                      >
                        <span style={{ color: "var(--text)" }}>{h.title || "Untitled"}</span>
                        {h.style && h.style !== "none" ? <span style={{ opacity: 0.7 }}> · {h.style}</span> : null}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            <textarea
              className="gen-prompt"
              rows={4}
              maxLength={2000}
              placeholder="Describe your shot — subject, motion, lighting, camera..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <div style={{ marginTop: 10, padding: 12, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 4, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
              <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.1em", color: "var(--muted)", textTransform: "uppercase" }}>
                {imageBusy ? "Uploading image..." : imageUrl ? "Starting frame: " + imageName : "Starting frame (optional)"}
              </span>
              {imageUrl ? (
                <button className="gen-button" style={{ padding: "6px 14px", fontSize: 10 }} onClick={() => { setImageUrl(null); setImageName(""); }}>Remove</button>
              ) : (
                <input type="file" accept="image/jpeg,image/png,image/webp" disabled={imageBusy} onChange={(e) => handleImagePick(e.target.files[0])} style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--text)" }} />
              )}
            </div>
            {(() => {
              const m = GEN_MODELS.find((x) => x.key === model);
              const supported = !!m?.endFrame;
              return (
                <div style={{ marginTop: 10, padding: 12, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 4, display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                  <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.1em", color: "var(--muted)", textTransform: "uppercase" }}>
                    {endBusy ? "Uploading closing frame..." : endImageUrl ? "Closing frame: " + endImageName : "Closing frame (optional)"}
                  </span>
                  {endImageUrl ? (
                    <button className="gen-button" style={{ padding: "6px 14px", fontSize: 10 }} onClick={() => { setEndImageUrl(null); setEndImageName(""); }}>Remove</button>
                  ) : supported ? (
                    <input type="file" accept="image/jpeg,image/png,image/webp" disabled={endBusy} onChange={(e) => handleEndImagePick(e.target.files[0])} style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--text)" }} />
                  ) : (
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "var(--muted)" }}>
                      Switch to a MiniMax tier to land the shot on an exact frame.
                    </span>
                  )}
                  {supported && (
                    <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "var(--muted)", flexBasis: "100%", lineHeight: 1.7 }}>
                      The shot ends exactly on this image. Works with or without a starting frame —
                      given on its own, the canvas follows it. The Frame Planner describes this frame
                      for any shot, and every take you have made can save the frame it ended on.
                    </span>
                  )}
                </div>
              );
            })()}

            <div className="gen-form-row" style={{ flexDirection: "column", alignItems: "stretch", gap: 8 }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.15em", color: "var(--accent)", textTransform: "uppercase" }}>Or generate a starting image</div>
              <input
                type="text"
                value={imgPrompt}
                onChange={(e) => setImgPrompt(e.target.value)}
                placeholder="A lighthouse keeper at dawn, storm clearing"
                style={{ width: "100%", background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 4, padding: "10px 12px", fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--text)", boxSizing: "border-box" }}
              />
              <div className="gen-cost" style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                <select className="gen-model-select" value={imgModel} onChange={(e) => setImgModel(e.target.value)}>
                  {IMAGE_MODELS.map((m) => <option key={m.key} value={m.key}>{m.label}</option>)}
                </select>
                <span>Cost: {IMAGE_MODELS.find((m) => m.key === imgModel)?.credits ?? 1} credits</span>
                <button className="gen-button" onClick={handleGenerateImage} disabled={imgGenBusy}>
                  {imgGenBusy ? "Generating..." : "Generate image"}
                </button>
              </div>
            </div>
            <VaultRefPicker
              model={model}
              prompt={prompt}
              imageUrl={imageUrl}
              duration={duration}
              setDuration={setDuration}
              value={vaultRefIds}
              onChange={setVaultRefIds}
              onOpenVault={() => setPage("vault")}
            />

            <div className="gen-form-row">
              <div className="gen-cost">
                <select className="gen-model-select" value={model} onChange={(e) => { setModel(e.target.value); track("model_selected", { model: e.target.value }); }}>
                  {GEN_MODELS.map((m) => (
                    <option key={m.key} value={m.key}>{m.label} · {m.costPerSecond} cr/s</option>
                  ))}
                </select>
                <select className="gen-model-select" value={duration} onChange={(e) => setDuration(Number(e.target.value))}>
                  {(GEN_MODELS.find((m) => m.key === model)?.durations ?? [5]).map((d) => (
                    <option key={d} value={d}>{d} seconds</option>
                  ))}
                </select>
                {(() => {
                  const m = GEN_MODELS.find((x) => x.key === model);
                  const ignored = !!(imageUrl && m?.ratioFromImage);
                  const LABELS = {
                    "16:9": "16:9 — Landscape", "9:16": "9:16 — Vertical", "1:1": "1:1 — Square",
                    "21:9": "21:9 — Ultrawide", "4:3": "4:3 — Classic", "3:4": "3:4 — Upright",
                  };
                  return (
                    <select
                      className="gen-model-select"
                      value={aspect}
                      onChange={(e) => setAspect(e.target.value)}
                      disabled={ignored}
                      title={ignored ? `${m?.label ?? "This model"} takes the aspect ratio from your starting image` : "Aspect ratio"}
                      style={{ opacity: ignored ? 0.5 : 1 }}
                    >
                      {(m?.ratios ?? ["16:9"]).map((r) => (
                        <option key={r} value={r}>{LABELS[r] ?? r}</option>
                      ))}
                    </select>
                  );
                })()}
                <span className="gen-total">{COST} credits for {duration}s</span>
                <span
                  className="gen-bal"
                  style={typeof profile?.credits === "number" && profile.credits < COST ? { color: "#F87171" } : undefined}
                >
                  balance {typeof profile?.credits === "number" ? profile.credits : "…"}
                </span>
              </div>
              {/*
                The panel decides for itself whether there is a shortfall left
                to talk about, and renders nothing when there is not. So this
                does not repeat that test: it would be the second place the
                rule is written, and the two would disagree the first time one
                of them changed.
              */}
              {shortBy ? (
                <OutOfCredits
                  cost={shortBy.cost}
                  balance={typeof profile?.credits === "number" ? profile.credits : shortBy.balance}
                  model={model}
                  seconds={duration}
                  user={user}
                  notify={notify}
                  onDismiss={() => setShortBy(null)}
                  onUseSeconds={(key, secs) => {
                    setModel(key);
                    setDuration(secs);
                    setShortBy(null);
                  }}
                />
              ) : ranAShot && !spentHidden && (
                <OutOfCredits
                  variant="spent"
                  cost={COST}
                  balance={typeof profile?.credits === "number" ? profile.credits : null}
                  model={model}
                  seconds={duration}
                  user={user}
                  notify={notify}
                  onDismiss={() => setSpentHidden(true)}
                  onUseSeconds={(key, secs) => {
                    setModel(key);
                    setDuration(secs);
                    setSpentHidden(true);
                  }}
                />
              )}
              <button className="gen-button" onClick={handleGenerate} disabled={submitting}>
                {submitting ? "Starting..." : "Generate"}
              </button>
            </div>
            <ShotPresets
              user={user}
              notify={notify}
              current={{ model, duration, aspect, prompt }}
              onApply={(d) => {
                if (d?.model) setModel(d.model);
                if (d?.duration) setDuration(Number(d.duration));
                if (d?.aspect) setAspect(d.aspect);
                if (d?.promptStart && !prompt.trim()) setPrompt(d.promptStart);
              }}
            />
            <div className="gen-form-row" style={{ display: "none" }}>
            </div>
            <div className="pf">
              <div className="pf-head">
                <span className="pf-title">Ready to generate?</span>
                <span className="pf-verdict" style={{ color: preflight.ready ? (preflight.warnings ? "#E5B769" : "#4ADE80") : "#F87171" }}>
                  {preflight.ready
                    ? preflight.warnings
                      ? "Ready, with notes"
                      : "\u2713 Ready"
                    : preflight.blocking + " thing" + (preflight.blocking === 1 ? "" : "s") + " to fix"}
                </span>
              </div>
              {preflight.items.map((i, n) => {
                const col = i.s === "ok" ? "#4ADE80" : i.s === "warn" ? "#E5B769" : i.s === "bad" ? "#F87171" : "var(--muted)";
                const mark = i.s === "ok" ? "\u2713" : i.s === "bad" ? "\u2715" : i.s === "warn" ? "!" : "\u00b7";
                return (
                  <div className="pf-row" key={n}>
                    <span className="pf-mark" style={{ color: col }}>{mark}</span>
                    <span><span className="pf-k">{i.t}</span> <span className="pf-d">— {i.d}</span></span>
                  </div>
                );
              })}
            </div>
            <div style={{ display: "none" }}>
            </div>
          </div>
        )}
        {gens.length > 0 && (
          <div className="gen-list" id="your-clips">
            {gens.map((g) => (
              <div key={g.id} className="gen-item">
                <div className="gen-item-prompt">{g.prompt}</div>
                <ContinuesLine generation={g} all={gens} />
                {g.status === "complete" && g.video_url ? (
                  <>
                    {videoUrls[g.id]
                      ? <video className="gen-item-video" src={videoUrls[g.id]} controls playsInline />
                      : <div className="gen-item-status" style={videoUrlFails[g.id] ? { color: "#E5B769" } : undefined}>{videoUrlFails[g.id] || "Preparing playback..."}</div>}
                    <div style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}>
                      <button className="gen-button" onClick={() => handleDownload(g)}>
                        ⬇ Download
                      </button>
                      <button className="gen-button" onClick={() => { setGenSubmission({ videoUrl: g.video_url, prompt: g.prompt, model: g.model }); setPage("submit"); }}>
                        Submit to Gallery
                      </button>
                      {!String(g.model || "").startsWith("upscale-") && (
                        <>
                          <button className="gen-button" onClick={() => handleEdit(g, "upscale-1080p")} disabled={editing === g.id}>
                            {editing === g.id ? "Starting..." : "Upscale 1080p"}
                          </button>
                          <button className="gen-button" onClick={() => handleEdit(g, "upscale-4k")} disabled={editing === g.id}>
                            Upscale 4K
                          </button>
                          <button className="gen-button" onClick={() => handleEdit(g, "extend-5")} disabled={editing === g.id}>
                            Extend +5s
                          </button>
                          <button className="gen-button" onClick={() => handleEdit(g, "extend-10")} disabled={editing === g.id}>
                            Extend +10s
                          </button>
                          <button className="gen-button" onClick={() => setLipsyncFor(lipsyncFor === g.id ? null : g.id)} disabled={editing === g.id}>
                            Lip Sync
                          </button>
                          <button className="gen-button" onClick={() => { setApPrefill?.({ prompt: g.prompt, modelKey: g.model }); setPage("autopsy"); }}>
                            Why didn't this work?
                          </button>
                          <TakeDebugger generation={g} notify={notify} setGenPrefill={setGenPrefill} setPage={setPage} />
                          <PromoteDraft generation={g} setGenPrefill={setGenPrefill} setPage={setPage} />
                          <PartTwo generation={g} setGenPrefill={setGenPrefill} setPage={setPage} notify={notify} className="gen-button" />
                          <button className="gen-button" onClick={() => openChain(g)}>
                            {chainFor === g.id ? "Close frame picker" : "Use a frame \u2192"}
                          </button>
                        </>
                      )}
                    </div>
                    {chainFor === g.id && videoUrls[g.id] && (
                      <div className="chain">
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.14em", color: "var(--accent)", textTransform: "uppercase", marginBottom: 10 }}>
                          Pick the frame to carry forward
                        </div>
                        <video
                          ref={chainVideoRef}
                          className="chain-video"
                          src={videoUrls[g.id]}
                          crossOrigin="anonymous"
                          preload="auto"
                          muted
                          playsInline
                          onLoadedMetadata={(e) => {
                            const d = e.currentTarget.duration || 0;
                            setChainMax(d);
                            const t = Math.max(0, d - 0.08);
                            setChainTime(t);
                            e.currentTarget.currentTime = t;
                          }}
                        />
                        <div className="chain-row">
                          <input
                            className="chain-slider"
                            type="range"
                            min={0}
                            max={chainMax || 0}
                            step={0.05}
                            value={chainTime}
                            onChange={(e) => {
                              const t = Number(e.target.value);
                              setChainTime(t);
                              if (chainVideoRef.current) chainVideoRef.current.currentTime = t;
                            }}
                          />
                          <span className="chain-t">{chainTime.toFixed(2)}s</span>
                        </div>
                        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                          <button className="gen-button" onClick={useFrame} disabled={chainBusy}>
                            {chainBusy ? "Capturing…" : "Use this frame"}
                          </button>
                          <button
                            className="gen-button"
                            onClick={() => {
                              const t = Math.max(0, chainMax - 0.08);
                              setChainTime(t);
                              if (chainVideoRef.current) chainVideoRef.current.currentTime = t;
                            }}
                          >
                            Jump to last frame
                          </button>
                        </div>
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, color: "var(--muted)", lineHeight: 1.7, marginTop: 10, opacity: 0.8 }}>
                          The frame becomes your starting frame for the next generation — the next shot inherits this composition, wardrobe and light instead of reconstructing them.
                        </div>
                      </div>
                    )}

                    {lipsyncFor === g.id && (
                      <div style={{ marginTop: 12, padding: 14, background: "var(--bg3)", border: "1px solid var(--border)", borderRadius: 4 }}>
                        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.1em", color: "var(--muted)", marginBottom: 10 }}>
                          {audioBusy ? "UPLOADING AUDIO..." : "CHOOSE AN AUDIO FILE — THE MOUTH WILL BE RE-SYNCED TO IT"}
                        </div>
                        <input type="file" accept="audio/*" disabled={audioBusy} onChange={(e) => handleAudioPick(g, e.target.files[0])} style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, color: "var(--text)" }} />
                      </div>
                    )}
                  </>
                ) : g.status === "failed" ? (
                  <div className="gen-item-status gen-failed">Failed, credits refunded. {humanFailure(g.error_message)}</div>
                ) : (
                  <div className="gen-item-status">Generating... this can take a few minutes.</div>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
