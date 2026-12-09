import { useCallback, useEffect, useState } from "react";
import { getSessionToken } from "./lib/session.js";

/*
  FestivalsAdminSection — RevaultAI Festivals

  Create a festival, hang finalists on it, open and close voting, reveal the
  winner, export the votes.

  Nothing here writes to the database. Every button posts to
  api/festival-admin.js, which checks server-side that the caller is an admin
  before the service role touches anything. The festivals tables have no write
  policies at all, so even a tampered build of this file can do nothing: it
  would simply be refused.

  Totals are shown here before a reveal, which the public page will not do.
  Hiding the tally is a promise to the audience, not to the person deciding
  whether to press Reveal.
*/

const EMPTY = {
  name: "", slug: "", host_name: "", host_logo_url: "", accent_color: "#7B3FE4",
  description: "", voting_opens_at: "", voting_closes_at: "",
  results_mode: "reveal", vote_rule: "per_festival", allow_change: false, is_demo: false,
};

const STATUS_LABEL = {
  draft: "Draft", voting_open: "Voting open",
  voting_closed: "Voting closed", results_revealed: "Results revealed",
};

export default function FestivalsAdminSection({ notify }) {
  const [festivals, setFestivals] = useState([]);
  const [finalists, setFinalists] = useState([]);
  const [tally, setTally] = useState({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [openId, setOpenId] = useState(null);
  const [fin, setFin] = useState({ title: "", creator_name: "", external_url: "", poster_url: "", runtime_seconds: "" });
  const [films, setFilms] = useState([]);
  const [chosenFilm, setChosenFilm] = useState("");

  const call = useCallback(async (body) => {
    const token = await getSessionToken();
    const res = await fetch("/api/festival-admin", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "That did not work.");
    return data;
  }, []);

  const load = useCallback(async (live = { current: true }) => {
    try {
      const d = await call({ action: "list" });
      if (!live.current) return;
      setFestivals(d.festivals); setFinalists(d.finalists); setTally(d.tally || {});
      const f = await call({ action: "list_films" });
      if (live.current) setFilms(f.films || []);
    } catch (err) { if (live.current) notify(err.message); }
    if (live.current) setLoading(false);
  }, [call, notify]);

  /*
    The await is inside the effect rather than the effect calling load()
    straight out, which both satisfies the rule about setState in an effect
    body and gives the fetch an unmount guard it needs anyway: this screen is
    one tab among several and leaving it mid-request should not set state on a
    component that is gone.
  */
  useEffect(() => {
    const live = { current: true };
    (async () => { await load(live); })();
    return () => { live.current = false; };
  }, [load]);

  async function run(body, done) {
    setBusy(true);
    try { const d = await call(body); await load(); if (done) done(d); }
    catch (err) { notify(err.message); }
    setBusy(false);
  }

  function createFestival(e) {
    e.preventDefault();
    run({ action: "create_festival", ...form }, () => {
      setForm(EMPTY);
      notify("Festival created as a draft. Add finalists, then open voting.");
    });
  }

  function addFinalist(e) {
    e.preventDefault();
    /*
      A finalist is one film or the other, never both: the database refuses a
      row carrying a creation id and an external link together, because two
      sources means two players and no answer about which one is the film.
      Picking from the list therefore clears the link, and the title and
      creator come from the film itself so they cannot drift from it.
    */
    const picked = chosenFilm ? films.find((f) => f.id === chosenFilm) : null;
    const body = picked
      ? {
          action: "add_finalist", festival_id: openId,
          creation_id: picked.id,
          title: fin.title.trim() || picked.title,
          creator_name: fin.creator_name.trim() || picked.creator,
          poster_url: fin.poster_url.trim() || picked.poster || null,
          runtime_seconds: fin.runtime_seconds === "" ? null : Number(fin.runtime_seconds),
        }
      : {
          action: "add_finalist", festival_id: openId, ...fin,
          runtime_seconds: fin.runtime_seconds === "" ? null : Number(fin.runtime_seconds),
        };
    run(body, () => {
      setFin({ title: "", creator_name: "", external_url: "", poster_url: "", runtime_seconds: "" });
      setChosenFilm("");
    });
  }

  async function exportCsv(f) {
    try {
      const d = await call({ action: "export_csv", festival_id: f.id });
      // Built in the browser from text the server returned, so no file is
      // ever written anywhere it could be served from.
      const url = URL.createObjectURL(new Blob([d.csv], { type: "text/csv" }));
      const a = document.createElement("a");
      a.href = url; a.download = f.slug + "-votes.csv"; a.click();
      URL.revokeObjectURL(url);
      notify(d.rows + " votes exported.");
    } catch (err) { notify(err.message); }
  }

  const field = (k, label, type = "text") => (
    <label style={{ display: "block", marginBottom: 10 }}>
      <span style={{ display: "block", color: "var(--muted)", fontSize: 11, fontFamily: "'DM Mono', monospace", marginBottom: 4 }}>{label}</span>
      <input
        type={type}
        value={form[k]}
        onChange={(e) => setForm({ ...form, [k]: e.target.value })}
        style={{ width: "100%", background: "var(--bg2)", color: "var(--text)", border: "1px solid var(--border)", borderRadius: 4, padding: 8, fontFamily: "'DM Mono', monospace", fontSize: 12 }}
      />
    </label>
  );

  if (loading) return <div style={{ color: "var(--muted)", fontSize: 13, padding: "24px 0", fontFamily: "'DM Mono', monospace" }}>Loading festivals...</div>;

  return (
    <div style={{ marginBottom: 64 }}>
      <div className="section-label">Festivals</div>

      <form onSubmit={createFestival} style={{ maxWidth: 520, marginBottom: 32, padding: 16, border: "1px solid var(--border)", borderRadius: 6 }}>
        <div style={{ color: "var(--text)", fontSize: 13, marginBottom: 12, fontFamily: "'DM Mono', monospace" }}>New festival</div>
        {field("name", "Name")}
        {field("slug", "Slug, lowercase, no spaces. The page is /festivals/<slug>")}
        {field("host_name", "Host name")}
        {field("host_logo_url", "Host logo URL")}
        {field("accent_color", "Accent color, hex")}
        {field("description", "Short description")}
        {field("voting_opens_at", "Voting opens, your local time", "datetime-local")}
        {field("voting_closes_at", "Voting closes, your local time", "datetime-local")}
        <label style={{ display: "block", marginBottom: 10 }}>
          <span style={{ display: "block", color: "var(--muted)", fontSize: 11, fontFamily: "'DM Mono', monospace", marginBottom: 4 }}>Results</span>
          <select value={form.results_mode} onChange={(e) => setForm({ ...form, results_mode: e.target.value })}
            style={{ width: "100%", background: "var(--bg2)", color: "var(--text)", border: "1px solid var(--border)", borderRadius: 4, padding: 8, fontFamily: "'DM Mono', monospace", fontSize: 12 }}>
            <option value="reveal">Hidden until I press Reveal</option>
            <option value="live">Live running totals</option>
          </select>
        </label>
        <label style={{ display: "block", marginBottom: 10 }}>
          <span style={{ display: "block", color: "var(--muted)", fontSize: 11, fontFamily: "'DM Mono', monospace", marginBottom: 4 }}>Vote rule</span>
          <select value={form.vote_rule} onChange={(e) => setForm({ ...form, vote_rule: e.target.value })}
            style={{ width: "100%", background: "var(--bg2)", color: "var(--text)", border: "1px solid var(--border)", borderRadius: 4, padding: 8, fontFamily: "'DM Mono', monospace", fontSize: 12 }}>
            <option value="per_festival">One vote per account, for the whole festival</option>
            <option value="per_film">One vote per account, per film</option>
          </select>
        </label>
        <label style={{ display: "flex", gap: 8, alignItems: "center", color: "var(--muted)", fontSize: 12, fontFamily: "'DM Mono', monospace", marginBottom: 8 }}>
          <input type="checkbox" checked={form.allow_change} onChange={(e) => setForm({ ...form, allow_change: e.target.checked })} />
          Voters can change their vote until voting closes
        </label>
        <label style={{ display: "flex", gap: 8, alignItems: "center", color: "var(--muted)", fontSize: 12, fontFamily: "'DM Mono', monospace", marginBottom: 12 }}>
          <input type="checkbox" checked={form.is_demo} onChange={(e) => setForm({ ...form, is_demo: e.target.checked })} />
          Demo festival. Its votes can be reset, and only its votes.
        </label>
        <button className="btn-approve" type="submit" disabled={busy}>Create festival</button>
      </form>

      {festivals.length === 0 ? (
        <div style={{ color: "var(--muted)", fontSize: 13, fontFamily: "'DM Mono', monospace" }}>No festivals yet.</div>
      ) : (
        <table className="admin-table">
          <thead><tr><th>Festival</th><th>Status</th><th>Votes</th><th>Actions</th></tr></thead>
          <tbody>
            {festivals.map((f) => {
              const mine = finalists.filter((x) => x.festival_id === f.id);
              const t = tally[f.id] || { total: 0, byFinalist: {} };
              return (
                <tr key={f.id}>
                  <td>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 18 }}>{f.name}</div>
                    <div style={{ color: "var(--muted)", fontSize: 11, fontFamily: "'DM Mono', monospace" }}>
                      /festivals/{f.slug}{f.is_demo ? " (demo)" : ""} · {mine.length} finalists
                    </div>
                  </td>
                  <td style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11 }}>{STATUS_LABEL[f.status]}</td>
                  <td style={{ fontFamily: "'DM Mono', monospace", fontSize: 13 }}>{t.total}</td>
                  <td>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                      <button className="btn-ghost" style={{ fontSize: 11 }} onClick={() => setOpenId(openId === f.id ? null : f.id)}>
                        {openId === f.id ? "Hide finalists" : "Finalists"}
                      </button>
                      {f.status !== "voting_open" && !f.revealed_at && (
                        <button className="btn-approve" disabled={busy} onClick={() => run({ action: "set_status", festival_id: f.id, status: "voting_open" })}>Open voting</button>
                      )}
                      {f.status === "voting_open" && (
                        <button className="btn-reject" disabled={busy} onClick={() => run({ action: "set_status", festival_id: f.id, status: "voting_closed" })}>Close voting</button>
                      )}
                      {f.status === "voting_closed" && !f.revealed_at && (
                        <button className="btn-approve" disabled={busy} onClick={() => run({ action: "set_status", festival_id: f.id, status: "results_revealed" })}>Reveal</button>
                      )}
                      <button className="btn-ghost" style={{ fontSize: 11 }} disabled={busy}
                        onClick={() => run({ action: "fetch_runtimes", festival_id: f.id },
                          (d) => notify(`${(d.filled || []).length} runtimes read from Mux, ${(d.skipped || []).length} skipped.`))}>
                        Runtimes
                      </button>
                      <button className="btn-ghost" style={{ fontSize: 11 }} onClick={() => exportCsv(f)}>CSV</button>
                      {f.is_demo && (
                        <button className="btn-ghost" style={{ fontSize: 11 }} disabled={busy}
                          onClick={() => run({ action: "reset_demo", festival_id: f.id }, () => notify("Demo votes cleared and voting reopened."))}>
                          Reset demo
                        </button>
                      )}
                    </div>

                    {openId === f.id && (
                      <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--border)" }}>
                        {mine.map((x) => (
                          <div key={x.id} style={{ display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center", marginBottom: 6 }}>
                            <span style={{ fontSize: 12 }}>
                              {x.sort_order}. {x.title}
                              <span style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11 }}>
                                {x.creator_name ? " · " + x.creator_name : ""} · {t.byFinalist[x.id] || 0} votes
                              </span>
                            </span>
                            <button className="btn-ghost" style={{ fontSize: 11 }} disabled={busy}
                              onClick={() => run({ action: "remove_finalist", finalist_id: x.id })}>Remove</button>
                          </div>
                        ))}
                        <form onSubmit={addFinalist} style={{ marginTop: 10 }}>
                          <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginBottom: 8 }}>
                            <select value={chosenFilm} onChange={(e) => setChosenFilm(e.target.value)}
                              style={{ background: "var(--bg2)", color: "var(--text)", border: "1px solid var(--border)", borderRadius: 4, padding: 6, fontFamily: "'DM Mono', monospace", fontSize: 11, maxWidth: 320 }}>
                              <option value="">Pick a RevaultAI film, or paste a link below</option>
                              {films.map((f) => (
                                <option key={f.id} value={f.id}>{f.title}{f.creator ? " · " + f.creator : ""}</option>
                              ))}
                            </select>
                            {chosenFilm && (
                              <button type="button" className="btn-ghost" style={{ fontSize: 11 }} onClick={() => setChosenFilm("")}>Clear</button>
                            )}
                          </div>
                          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                            {["title", "creator_name", "external_url", "poster_url", "runtime_seconds"]
                              .filter((k) => !(chosenFilm && k === "external_url"))
                              .map((k) => (
                                <input key={k}
                                  placeholder={chosenFilm && (k === "title" || k === "creator_name") ? k.replace(/_/g, " ") + " (from the film)" : k.replace(/_/g, " ")}
                                  value={fin[k]}
                                  onChange={(e) => setFin({ ...fin, [k]: e.target.value })}
                                  style={{ background: "var(--bg2)", color: "var(--text)", border: "1px solid var(--border)", borderRadius: 4, padding: 6, fontFamily: "'DM Mono', monospace", fontSize: 11, width: k === "title" ? 180 : 140 }} />
                              ))}
                            <button className="btn-approve" type="submit" disabled={busy}>Add finalist</button>
                          </div>
                        </form>
                      </div>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}
