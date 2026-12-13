import { useEffect, useState } from "react";
import { track } from "./lib/analytics.js";
import { supabase } from "./lib/supabase.js";
import { freshGenerationUrl } from "./lib/videoUrls.js";
import FinishCut from "./FinishCut.jsx";
import CutPreview from "./CutPreview.jsx";
import FinishExport from "./FinishExport.jsx";
import FinishRender from "./FinishRender.jsx";
import { PARTNERS, PARTNER_LINK_PROPS, AFFILIATE_NOTE, partnerHref } from "./lib/partners.js";

/*
  FinishPage — RevaultAI (pass 1: choose and analyze)
  Turn a project's generations — keepers and rejects alike — into a scene.
  This pass reads each clip for what could be used in an edit. Assembly,
  preview and export build on these readings.
*/

const MAX_CLIPS = 12;
const LENGTHS = [15, 30, 60];
// Without an active project this page reads every take the creator has.
// Each one gets a signed URL on load, so the list is bounded: newest
// first from the server, then flipped back into shooting order.
const RECENT_LIMIT = 60;

const styles = `
  .fn { max-width: 980px; margin: 0 auto; padding: 0 48px; }
  .fn-label { font-family: 'DM Mono', monospace; font-size: 9px; letter-spacing: 0.2em; color: var(--accent); text-transform: uppercase; margin-bottom: 10px; }
  .fn-body { font-family: 'DM Mono', monospace; font-size: 11px; color: var(--muted); line-height: 1.8; }
  .fn-panel { border: 1px solid var(--border); border-radius: 8px; padding: 22px 24px; background: var(--surface); margin-bottom: 18px; }
  .fn-btn { background: none; border: 1px solid var(--border); color: var(--muted); border-radius: 3px; padding: 7px 13px; font-family: 'DM Mono', monospace; font-size: 10px; letter-spacing: 0.08em; cursor: pointer; }
  .fn-btn:hover { color: var(--text); border-color: var(--muted); }
  .fn-btn.on { color: var(--accent); border-color: var(--accent); background: var(--bg); }
  .fn-text { width: 100%; background: var(--bg); border: 1px solid var(--border); border-radius: 4px; padding: 12px 14px; font-family: 'DM Mono', monospace; font-size: 12px; color: var(--text); line-height: 1.8; resize: vertical; box-sizing: border-box; }
  .fn-clip { display: grid; grid-template-columns: 20px 150px 1fr; gap: 14px; padding: 14px 0; border-bottom: 1px solid var(--border); align-items: start; }
  .fn-clip video { width: 150px; aspect-ratio: 16 / 9; object-fit: cover; border-radius: 3px; background: #000; }
  .fn-check { width: 16px; height: 16px; margin-top: 4px; accent-color: var(--accent); }
  .fn-meta { font-family: 'DM Mono', monospace; font-size: 10px; color: var(--muted); letter-spacing: 0.05em; margin-bottom: 5px; }
  .fn-tag { display: inline-block; font-family: 'DM Mono', monospace; font-size: 8px; letter-spacing: 0.14em; text-transform: uppercase; border-radius: 3px; padding: 2px 6px; margin-right: 6px; }
  .fn-bar { position: relative; height: 14px; background: var(--bg3); border-radius: 3px; margin: 8px 0 6px; overflow: hidden; }
  .fn-seg { position: absolute; top: 0; bottom: 0; }
  .fn-legend { display: flex; gap: 14px; flex-wrap: wrap; font-family: 'DM Mono', monospace; font-size: 9px; color: var(--muted); letter-spacing: 0.06em; }
  .fn-legend i { display: inline-block; width: 9px; height: 9px; border-radius: 2px; margin-right: 5px; vertical-align: -1px; }
  @media (max-width: 760px) { .fn { padding: 0 20px; } .fn-clip { grid-template-columns: 20px 1fr; } .fn-clip video { display: none; } }
`;

const QUALITY = { strong: "#4ADE80", usable: "#7B3FE4", weak: "rgba(123,63,228,0.45)" };

// Evenly spaced stills from a clip, roughly one a second, downscaled hard.
function sampleFrames(url) {
  return new Promise((resolve, reject) => {
    const v = document.createElement("video");
    v.crossOrigin = "anonymous"; v.preload = "auto"; v.muted = true; v.playsInline = true; v.src = url;
    const frames = []; let i = 0; let times = []; let duration = 0;
    v.addEventListener("error", () => reject(new Error("Couldn't load the clip. If it plays on the page, the storage bucket needs GET allowed in its CORS policy.")));
    v.addEventListener("loadedmetadata", () => {
      duration = v.duration || 0;
      if (!duration || !isFinite(duration)) return reject(new Error("Couldn't read the clip's length."));
      const count = Math.max(4, Math.min(12, Math.round(duration)));
      times = Array.from({ length: count }, (_, n) => Math.min(duration - 0.05, (duration * (n + 0.5)) / count));
      v.currentTime = times[0];
    });
    v.addEventListener("seeked", () => {
      try {
        const scale = Math.min(1, 640 / Math.max(v.videoWidth || 1, v.videoHeight || 1));
        const c = document.createElement("canvas");
        c.width = Math.round((v.videoWidth || 640) * scale);
        c.height = Math.round((v.videoHeight || 360) * scale);
        c.getContext("2d").drawImage(v, 0, 0, c.width, c.height);
        frames.push({ t: times[i], data: c.toDataURL("image/jpeg", 0.7).split(",")[1] });
      } catch {
        return reject(new Error("Couldn't read frames from this clip."));
      }
      i++;
      if (i < times.length) v.currentTime = times[i];
      else resolve({ frames, duration });
    });
  });
}

function ClipTimeline({ a }) {
  const pct = (s) => `${(s / a.duration) * 100}%`;
  return (
    <>
      <div className="fn-bar">
        {a.usable.map((u, i) => (
          <div key={"u" + i} className="fn-seg" style={{ left: pct(u.from), width: pct(u.to - u.from), background: QUALITY[u.quality] }} title={`${u.from}–${u.to}s · ${u.quality} · ${u.why}`} />
        ))}
        {a.defects.map((d, i) => (
          <div key={"d" + i} className="fn-seg" style={{ left: pct(d.from), width: pct(d.to - d.from), background: d.severity === "error" ? "rgba(248,113,113,0.85)" : "rgba(229,183,105,0.7)", height: 4, top: "auto", bottom: 0 }} title={`${d.from}–${d.to}s · ${d.issue}`} />
        ))}
        {a.best && (
          <div className="fn-seg" style={{ left: pct(a.best.from), width: pct(a.best.to - a.best.from), border: "1px solid #fff", borderRadius: 2, boxSizing: "border-box" }} title={`Best: ${a.best.why}`} />
        )}
      </div>
      <div className="fn-body" style={{ fontSize: 10 }}>
        {a.best ? <>Best: <span style={{ color: "var(--text)" }}>{a.best.from}–{a.best.to}s</span> — {a.best.why}</> : "Nothing usable in this clip."}
      </div>
      {a.defects.length > 0 && (
        <div className="fn-body" style={{ fontSize: 10, opacity: 0.85 }}>
          {a.defects.slice(0, 2).map((d, i) => <div key={i}>{d.from}–{d.to}s: {d.issue}</div>)}
        </div>
      )}
    </>
  );
}

export default function FinishPage({ user, activeProject, setPage, notify, onSignInClick }) {
  /*
    One named event when the tool is opened, so a creator who reaches it and
    leaves can be counted. This is not pageview capture: it is four hand-
    written events on four creation tools, which is what section 2 of the
    privacy policy means by an explicitly recorded product event. There is
    no automatic capture anywhere, and an anonymous visitor still gets no
    profile, because person_profiles is set to identified_only.
  */
  useEffect(() => { track("finish_opened", { has_project: !!activeProject }); }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const [gens, setGens] = useState([]);
  const [keepers, setKeepers] = useState(new Set());
  const [picked, setPicked] = useState(new Set());
  const [urls, setUrls] = useState({});
  const [scene, setScene] = useState("");
  const [length, setLength] = useState(30);
  const [running, setRunning] = useState(false);
  const [progress, setProgress] = useState("");
  const [loading, setLoading] = useState(true);
  const [cut, setCut] = useState(null);
  const [cutId, setCutId] = useState(null);

  /*
    An edited cut is written back to the row it came from. Keeping it in page
    state alone would mean reordering three shots, closing the tab, and getting
    the editor's original ordering back — the same "cannot fix one decision"
    problem the buttons exist to solve.

    The screen updates first and the write follows. A failed save says so
    rather than silently reverting under someone's hands.
  */
  async function saveCut(next) {
    setCut(next);
    if (!cutId) {
      notify?.("Reordered here, but this cut has no saved row to update \u2014 assemble again to keep changes.");
      return;
    }
    const { error } = await supabase.from("finish_cuts").update({ cut: next }).eq("id", cutId);
    if (error) notify?.("Changed here, but couldn't save it: " + error.message);
  }
  const [assembling, setAssembling] = useState(false);

  // Returns a link signed right now, and throws the reason if it can't.
  async function signUrl(g) {
    const url = await freshGenerationUrl(g.id);
    setUrls((u) => ({ ...u, [g.id]: url }));
    return url;
  }

  useEffect(() => {
    if (!user?.id) { setLoading(false); return; }
    const pid = activeProject?.id ?? null;
    /*
      No active project means no project filter — not an empty page. The
      active project is set in exactly one place, by a button on Projects
      that most creators never press, so gating these reads on one left
      Finish permanently blank for anyone who hadn't. Row-level security
      still scopes all four reads to this creator.
    */
    const inProject = (q) => (pid ? q.eq("project_id", pid) : q);
    (async () => {
      const [{ data: g }, { data: s }, { data: b }] = await Promise.all([
        inProject(supabase.from("generations").select("id, prompt, model, status, video_url, take_status, reject_reason, finish_analysis, created_at").eq("status", "complete"))
          .order("created_at", { ascending: false }).limit(RECENT_LIMIT),
        inProject(supabase.from("shots").select("selected_generation_id")),
        inProject(supabase.from("scene_breakdowns").select("breakdown")).order("created_at", { ascending: false }).limit(1),
      ]);
      // Fetched newest-first so the cap keeps the most recent work; the page
      // itself reads oldest-first, the order the takes were shot in.
      const list = (g ?? []).slice().reverse();
      setGens(list);
      setKeepers(new Set((s ?? []).map((x) => x.selected_generation_id).filter(Boolean)));
      setPicked(new Set(list.slice(0, MAX_CLIPS).map((x) => x.id)));
      const logline = b?.[0]?.breakdown?.logline;
      if (logline) setScene((cur) => cur || logline);
      setLoading(false);
      for (const one of list) signUrl(one);
      const { data: c } = await inProject(supabase.from("finish_cuts").select("id, cut")).order("created_at", { ascending: false }).limit(1);
      setCut(c?.[0]?.cut ?? null);
      setCutId(c?.[0]?.id ?? null);
    })();
  }, [user?.id, activeProject?.id]);

  function toggle(id) {
    setPicked((p) => {
      const n = new Set(p);
      if (n.has(id)) n.delete(id);
      else if (n.size < MAX_CLIPS) n.add(id);
      else notify?.(`Up to ${MAX_CLIPS} clips per scene.`);
      return n;
    });
  }

  async function analyze() {
    const todo = gens.filter((g) => picked.has(g.id) && !g.finish_analysis);
    if (todo.length === 0) return;
    setRunning(true);
    const { data: sess } = await supabase.auth.getSession();
    let done = 0;
    for (const g of todo) {
      done++;
      setProgress(`Reading clip ${done} of ${todo.length}…`);
      try {
        const { frames, duration } = await sampleFrames(await signUrl(g));
        const r = await fetch("/api/finish-analyze", {
          method: "POST",
          headers: { Authorization: "Bearer " + sess?.session?.access_token, "Content-Type": "application/json" },
          body: JSON.stringify({ generationId: g.id, frames, duration }),
        });
        const j = await r.json().catch(() => ({}));
        if (!r.ok) { notify?.(j.error || "Couldn't analyze a clip."); if (r.status === 429) break; continue; }
        setGens((list) => list.map((x) => (x.id === g.id ? { ...x, finish_analysis: j.analysis } : x)));
      } catch (e) {
        notify?.(e.message || "Couldn't analyze a clip.");
      }
    }
    setRunning(false);
    setProgress("");
  }

  async function assemble() {
    const ids = gens.filter((g) => picked.has(g.id) && g.finish_analysis).map((g) => g.id);
    if (ids.length === 0) return;
    setAssembling(true);
    try {
      const { data: sess } = await supabase.auth.getSession();
      const r = await fetch("/api/finish-assemble", {
        method: "POST",
        headers: { Authorization: "Bearer " + sess?.session?.access_token, "Content-Type": "application/json" },
        body: JSON.stringify({ projectId: activeProject?.id ?? null, scene, length, clipIds: ids }),
      });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) notify?.(j.error || "Couldn't assemble the cut.");
      else { setCut(j.cut); setCutId(j.cutId ?? null); }
    } catch {
      notify?.("Couldn't assemble the cut.");
    }
    setAssembling(false);
  }

  const header = (
    <div className="page-hdr">
      <div className="page-hdr-eyebrow">Production</div>
      <div className="page-hdr-title">Finish</div>
      <div className="page-hdr-sub">Turn a pile of takes into a scene.</div>
    </div>
  );

  if (!user) {
    return (
      <div className="page">{header}
        <section className="section"><div className="empty-state">
          <div className="empty-text">Sign in to finish a scene from your takes.</div>
          <button className="btn-primary" style={{ marginTop: 20 }} onClick={onSignInClick}>Sign in</button>
        </div></section>
      </div>
    );
  }

  const chosen = gens.filter((g) => picked.has(g.id));
  const pending = chosen.filter((g) => !g.finish_analysis).length;
  const analyzed = chosen.length - pending;

  return (
    <div className="page">
      <style>{styles}</style>
      {header}
      <section className="section">
        <div className="fn">
          <div className="fn-body" style={{ maxWidth: 660, marginBottom: 26 }}>
            Choose the takes to work from — including the ones you rejected. A failed clip often hides a usable second or two: a clean reaction before the face drifts, an establishing view before the camera wanders. Finish reads each clip for those moments. Free while it's new.
          </div>

          {!activeProject && (
            <div className="fn-body" style={{ maxWidth: 660, marginBottom: 26, opacity: 0.75 }}>
              Showing your most recent takes across everything you&rsquo;ve made.{" "}
              <button
                className="fn-btn"
                style={{ verticalAlign: "baseline" }}
                onClick={() => setPage("projects")}
              >Set a project active</button>{" "}
              to narrow this to one film.
            </div>
          )}

          <div className="fn-panel">
            <div className="fn-label">The scene</div>
            <textarea
              className="fn-text"
              rows={3}
              maxLength={1200}
              value={scene}
              onChange={(e) => setScene(e.target.value)}
              placeholder="What should this scene be? e.g. Maya slips the envelope into her bag while Jonah's back is turned; she almost gets caught."
            />
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap", marginTop: 12 }}>
              <span className="fn-body" style={{ fontSize: 10 }}>Target length</span>
              {LENGTHS.map((l) => (
                <button key={l} className={"fn-btn" + (length === l ? " on" : "")} onClick={() => setLength(l)}>{l}s</button>
              ))}
            </div>
          </div>

          <div className="fn-panel">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 10, marginBottom: 6 }}>
              <div className="fn-label" style={{ marginBottom: 0 }}>{activeProject ? `Takes in ${activeProject.name}` : "All your takes"} — {chosen.length} chosen</div>
              <div className="fn-legend">
                <span><i style={{ background: QUALITY.strong }} />strong</span>
                <span><i style={{ background: QUALITY.usable }} />usable</span>
                <span><i style={{ background: "rgba(248,113,113,0.85)" }} />defect</span>
                <span><i style={{ border: "1px solid #fff" }} />best</span>
              </div>
            </div>

            {loading ? (
              <div className="fn-body" style={{ padding: "14px 0" }}>Loading your takes…</div>
            ) : gens.length === 0 ? (
              <div className="fn-body" style={{ padding: "14px 0" }}>{activeProject ? "No finished takes in this project yet. Generate some shots under it first." : "No finished takes yet. Generate a shot first and it will show up here."}</div>
            ) : (
              gens.map((g) => {
                const a = g.finish_analysis;
                return (
                  <div className="fn-clip" key={g.id}>
                    <input type="checkbox" className="fn-check" checked={picked.has(g.id)} onChange={() => toggle(g.id)} />
                    {urls[g.id] ? <video src={urls[g.id]} muted playsInline preload="metadata" controls /> : <div style={{ width: 150, aspectRatio: "16 / 9", background: "#000", borderRadius: 3 }} />}
                    <div style={{ minWidth: 0 }}>
                      <div className="fn-meta">
                        {keepers.has(g.id) && <span className="fn-tag" style={{ color: "#4ADE80", border: "1px solid #4ADE8055" }}>keeper</span>}
                        {g.take_status === "rejected" && <span className="fn-tag" style={{ color: "#F87171", border: "1px solid #F8717155" }}>rejected{g.reject_reason ? " · " + g.reject_reason : ""}</span>}
                        {g.model}
                      </div>
                      <div className="fn-body" style={{ color: "var(--text)", fontSize: 11, marginBottom: 2 }}>
                        {a?.summary || (g.prompt ? g.prompt.slice(0, 140) + (g.prompt.length > 140 ? "…" : "") : "Untitled take")}
                      </div>
                      {a ? <ClipTimeline a={a} /> : <div className="fn-body" style={{ fontSize: 10, opacity: 0.7 }}>Not analyzed yet.</div>}
                    </div>
                  </div>
                );
              })
            )}

            <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap", marginTop: 18 }}>
              <button className="btn-primary" onClick={analyze} disabled={running || pending === 0}>
                {running ? progress || "Working…" : pending === 0 ? (chosen.length ? "\u2713 All chosen clips analyzed" : "Choose some clips") : `Analyze ${pending} clip${pending === 1 ? "" : "s"}`}
              </button>
              {analyzed > 0 && !running && (
                <button className="fn-btn on" onClick={assemble} disabled={assembling}>{assembling ? "Assembling the cut…" : `${cut ? "Reassemble" : "Assemble"} a cut from ${analyzed} clip${analyzed === 1 ? "" : "s"}`}</button>
              )}
            </div>
          </div>
          {cut?.shots?.length > 0 && <CutPreview shots={cut.shots} urls={urls} />}
          {cut && <FinishRender cut={cut} urls={urls} title={activeProject?.name} />}
          {cut && <FinishExport cut={cut} urls={urls} gens={gens} title={activeProject?.name} scene={scene} />}
          {cut && <FinishCut cut={cut} gens={gens} urls={urls} notify={notify} onChange={saveCut} />}
          {/*
            Only once a cut exists. Somebody who has just watched their own
            footage play as a sequence is the one person on the site with a
            music problem; anyone earlier is being sold something they do not
            need yet. The note sits next to the link rather than on the
            privacy page, because a disclosure a reader cannot see while
            deciding whether to click is decoration.
          */}
          {cut && (
            <div style={{ marginTop: 28, paddingTop: 18, borderTop: "1px solid var(--border)", maxWidth: 520 }}>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--accent)", marginBottom: 8 }}>
                Now it needs sound
              </div>
              <p style={{ fontFamily: "'DM Mono', monospace", fontSize: 11, lineHeight: 1.8, color: "var(--muted)", margin: "0 0 10px" }}>
                A cut that feels flat is usually missing score and room tone rather
                than better shots. Music for a film you publish has to be cleared for
                it, which a commercial recording is not.{" "}
                <a
                  href={partnerHref("epidemic-sound", "finish")}
                  {...PARTNER_LINK_PROPS}
                  onClick={() => track("affiliate_link_clicked", { partner: "epidemic-sound", where: "finish" })}
                  style={{ color: "var(--accent-text, var(--accent))" }}
                >
                  {PARTNERS["epidemic-sound"].name} &#8599;
                </a>{" "}
                is what we use.{" "}
                {/* A real href rather than setPage: this page is given no way to
                    carry a slug, and a crawler can follow an anchor. */}
                <a href="/blog/how-to-score-an-ai-short-film" style={{ color: "var(--accent-text, var(--accent))" }}>
                  How to score a short &#8594;
                </a>
              </p>
              <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 9, color: "var(--muted)", letterSpacing: "0.06em", lineHeight: 1.5 }}>
                {AFFILIATE_NOTE}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}