import { useEffect, useState } from "react";
import { supabase } from "./lib/supabase.js";
import { localTimeLabel, timeLeft } from "./lib/festival.js";

/*
  FestivalsIndexPage — RevaultAI Festivals

  The list at /festivals. It exists mainly so the singular /festival redirect
  has somewhere to land, and so a visitor who deletes the slug off the end of
  a shared link gets a page rather than a 404.

  Draft festivals are not here, and not because this filters them: the select
  policy on the table refuses them, so a draft cannot leak through a listing
  no matter what this file asks for.
*/

export default function FestivalsIndexPage({ setPage, setFestivalSlug }) {
  const [rows, setRows] = useState(null);

  useEffect(() => {
    const live = { current: true };
    (async () => {
      const { data } = await supabase
        .from("festivals")
        .select("slug, name, host_name, accent_color, description, status, voting_closes_at, is_demo")
        .order("created_at", { ascending: false });
      /*
        Demos are reachable by their link and are not advertised. A preview
        built for one organizer, carrying their name, should reach exactly the
        person it was sent to and nobody browsing the site.
      */
      if (live.current) setRows((data ?? []).filter((f) => f.is_demo !== true));
    })();
    return () => { live.current = false; };
  }, []);

  function open(slug) {
    setFestivalSlug(slug);
    setPage("festival");
  }

  return (
    <div className="page">
      <section className="section">
        <div className="page-hdr">
          <div className="page-hdr-eyebrow">Festivals</div>
          <div className="page-hdr-title">Festivals on RevaultAI</div>
          <div className="page-hdr-sub">
            Organizers host their own nights here. Finalists are shown under the host&rsquo;s
            branding, and the audience votes.
          </div>
        </div>

        {rows === null ? (
          <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 13 }}>Loading...</div>
        ) : rows.length === 0 ? (
          <div className="empty-state"><div className="empty-text">No festivals are running right now.</div></div>
        ) : (
          <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
            {rows.map((f) => {
              const left = f.status === "voting_open" ? timeLeft(f.voting_closes_at) : null;
              return (
                <button key={f.slug} onClick={() => open(f.slug)}
                  style={{ textAlign: "left", background: "var(--bg2)", border: "1px solid var(--border)", borderLeft: `3px solid ${f.accent_color || "#7B3FE4"}`, borderRadius: 8, padding: 18, cursor: "pointer", color: "var(--text)" }}>
                  <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 24, fontWeight: 400 }}>
                    {f.name}{f.is_demo ? " " : ""}
                    {f.is_demo && (
                      <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 10, letterSpacing: "0.12em", textTransform: "uppercase", border: "1px solid var(--border)", borderRadius: 999, padding: "2px 7px", marginLeft: 6, verticalAlign: "middle" }}>
                        Sample
                      </span>
                    )}
                  </div>
                  {f.host_name && (
                    <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11, marginTop: 4 }}>
                      Presented by {f.host_name}
                    </div>
                  )}
                  {f.description && (
                    <p style={{ color: "var(--muted)", fontSize: 13, lineHeight: 1.6, marginTop: 10 }}>{f.description}</p>
                  )}
                  <div style={{ color: "var(--muted)", fontFamily: "'DM Mono', monospace", fontSize: 11, marginTop: 10 }}>
                    {f.status === "voting_open" ? (left ? `Voting open, ${left} left` : "Voting open")
                      : f.status === "results_revealed" ? "Results in"
                      : f.status === "voting_closed" ? "Voting closed"
                      : "Coming soon"}
                    {f.voting_closes_at && f.status === "voting_open" ? ` · closes ${localTimeLabel(f.voting_closes_at)}` : ""}
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
