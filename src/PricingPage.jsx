import { useEffect, useRef, useState } from "react";
import { CREDIT_PACKS, bestValuePack, centsPerCredit, creditCheckoutUrl, perCreditLabel, priceLabel, savingVsStarter } from "./lib/creditPacks.js";
import { DEFAULT_MODEL, GEN_MODELS, costOf, modelOf, shortLabel, snapDuration } from "./lib/genModels.js";
import { WELCOME_CREDITS, welcomeShots, WELCOME_GRANT_OPEN } from "./lib/genModels.js";
import { rememberPack, takePack } from "./lib/pendingPack.js";
import { track } from "./lib/analytics.js";

/*
  PricingPage — RevaultAI

  Public and indexable, which is the entire reason it exists. The packs were
  only ever shown inside the Generate page and Settings — both behind a sign-in
  wall, and /generate is in NOINDEX — so nobody could find out what this costs
  without opening an account first. For a paid tool that is the worst possible
  order of operations, and it is also the pricing URL a directory listing asks
  for and we did not have.

  Every figure here is read from lib/creditPacks.js and lib/genModels.js, both
  of which have verify routes checking them against the server. Nothing on this
  page is a number somebody typed twice.
*/

// One address, matching the one the Terms and the Refund Policy already give.
const SUPPORT = "rich@revaultai.com";

const MONO = "'DM Mono', monospace";
const SERIF = "'Cormorant Garamond', serif";
const SYNE = "'Syne', sans-serif";

const label = { fontFamily: MONO, fontSize: 10, letterSpacing: "0.2em", color: "var(--accent)", textTransform: "uppercase" };
const body = { fontFamily: MONO, fontSize: 12, color: "var(--muted)", lineHeight: 1.85 };
const h2 = { fontFamily: SERIF, fontSize: 30, fontWeight: 300, color: "var(--text)", margin: "0 0 14px" };

export default function PricingPage({ user, profile, setPage, notify, onSignInClick }) {
  const [buying, setBuying] = useState(null);
  const best = bestValuePack();

  // One named event when the page is opened, the same hand-written kind the
  // privacy policy describes. No automatic capture anywhere.
  useEffect(() => { track("pricing_viewed", { signed_in: !!user }); }, []);   // eslint-disable-line react-hooks/exhaustive-deps

  async function buy(packKey) {
    track("pack_clicked", { pack: packKey, source: "pricing", signed_in: !!user });
    if (!user) {
      // Keep the choice they just made, so signing up does not cost them the
      // decision and make them find the pack again.
      rememberPack(packKey);
      onSignInClick?.();
      return;
    }
    setBuying(packKey);
    try {
      window.location.assign(await creditCheckoutUrl(packKey, user.id));
    } catch (err) {
      notify?.("Checkout failed: " + err.message);
      setBuying(null);
    }
  }

  /*
    Picking up after sign-in.

    Runs when a user appears where there was none, which is exactly the moment
    the modal closes on a successful sign-in. takePack clears as it reads, so
    this can only fire once, and it will not fire at all for somebody who
    confirmed an email in a new tab, because session storage does not travel
    there. That is the right answer: a payment page nobody pressed for is a
    worse surprise than an extra click.
  */
  const resumed = useRef(false);
  useEffect(() => {
    if (!user || resumed.current) return;
    resumed.current = true;
    const pack = takePack();
    if (!pack) return;
    // Out of the effect body rather than called from it: buy() sets state and
    // then navigates away, and doing both synchronously inside an effect is
    // the cascading-render pattern the linter objects to. A tick also lets
    // the signed-in render settle before the browser leaves for Stripe.
    const t = setTimeout(() => buy(pack), 0);
    return () => clearTimeout(t);
    // buy closes over user, which is what gates it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  /*
    THE SHOWCASE TAKE

    What a pack buys is stated in the longest thing the site can make, a
    full-length clip with its own sound, because that is the output somebody
    is weighing the price against. Everything here is derived: the model is
    looked up by key, the length is the longest that model offers, and the
    cost comes from costOf. Nothing on this page is a number somebody typed.

    modelOf falls back to the default when a key is retired, so this page can
    never quote a clip from a model that is no longer on sale. The sound claim
    is made only when the fallback did not happen, because the default model
    does not generate audio and the sentence would then be false.
  */
  const showcase = modelOf("happywan-480");
  const showcaseIsHappyWan = showcase.key.startsWith("happywan");
  const showcaseSeconds = Math.max(...showcase.durations);
  const showcaseCredits = costOf(showcase.key, showcaseSeconds);

  // The short take on the model the generator opens with, as a second line,
  // because not everybody is buying for long clips.
  const shortSeconds = snapDuration(DEFAULT_MODEL, 5);
  const shortCredits = costOf(DEFAULT_MODEL, shortSeconds);

  const money = (cents) => "$" + (cents / 100).toFixed(2);

  /*
    The two "what this buys" lines. Written as functions rather than inline in
    the card so the singular reads properly: "1 clips of 45 seconds, about
    $4.50 each" was what the first version of this said on the Starter pack,
    and one of anything does not cost "about" a price "each".
  */
  const longClips = (pack) => Math.floor(pack.credits / showcaseCredits);
  const sound = showcaseIsHappyWan ? " with sound" : "";

  function longClipsLine(pack) {
    const n = longClips(pack);
    const each = money(showcaseCredits * centsPerCredit(pack));
    return n === 1
      ? `1 clip of ${showcaseSeconds} seconds${sound}, ${each}`
      : `${n} clips of ${showcaseSeconds} seconds${sound}, about ${each} each`;
  }

  function shortShotsLine(pack) {
    const n = Math.floor(pack.credits / shortCredits);
    return `${n} ${n === 1 ? "shot" : "shots"} of ${shortSeconds} seconds on ${shortLabel(DEFAULT_MODEL)}`;
  }

  // A worked example in the same take, priced at the best pack.
  const exampleCents = showcaseCredits * centsPerCredit(best);

  return (
    <div className="page">
      {!user && WELCOME_GRANT_OPEN && (
        <div style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "var(--muted)", lineHeight: 1.7, padding: "12px 16px", background: "var(--bg2)", border: "1px solid var(--border)", borderLeft: "2px solid var(--accent)", borderRadius: 4, marginBottom: 24 }}>
          Before any of this: open the generator and {WELCOME_CREDITS} credits are added to your account, enough for {welcomeShots()} five-second shots at 1080p. No card.
        </div>
      )}
      <div className="pricing-wrap">

        <div style={{ ...label, marginBottom: 12, cursor: "pointer" }} onClick={() => setPage("home")}>
          &larr; RevaultAI
        </div>
        <h1 style={{ fontFamily: SERIF, fontSize: 48, fontWeight: 300, color: "var(--text)", marginBottom: 10 }}>
          Pricing
        </h1>
        <div style={{ ...body, maxWidth: 560, marginBottom: 56 }}>
          Credits, bought once and spent per second of output. There is no subscription,
          nothing recurring, and no charge for the planning tools.
        </div>

        {/* ---------------- the packs ---------------- */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 16 }}>
          {CREDIT_PACKS.map((pack) => {
            const isBest = pack.key === best.key;
            const saving = savingVsStarter(pack);
            return (
              <div
                key={pack.key}
                className={isBest ? "pricing-pack pricing-pack-best" : "pricing-pack"}
                style={{
                  border: "1px solid " + (isBest ? "var(--accent)" : "var(--border)"),
                  background: "var(--bg2)", borderRadius: 8, padding: "26px 22px 22px",
                  display: "flex", flexDirection: "column", gap: 10,
                }}
              >
                <div style={{ ...label, color: isBest ? "var(--accent)" : "var(--muted)", fontSize: 9 }}>
                  {pack.label}{isBest ? " · best value" : ""}
                </div>
                <div style={{ fontFamily: SYNE, fontWeight: 700, fontSize: 30, color: "var(--text)", lineHeight: 1 }}>
                  {pack.credits}
                  <span style={{ fontSize: 12, fontWeight: 400, color: "var(--muted)", marginLeft: 6 }}>credits</span>
                </div>
                <div style={{ fontFamily: SYNE, fontSize: 18, color: "var(--text)" }}>{priceLabel(pack)}</div>
                <div style={{ fontFamily: MONO, fontSize: 10, color: "var(--muted)", lineHeight: 1.7 }}>
                  {perCreditLabel(pack)}
                  {saving > 0 && <><br />{saving}&#37; cheaper per credit than Starter</>}
                </div>
                {/*
                  What the pack actually makes. Both lines are computed from
                  creditPacks.js and genModels.js, so a price change or a new
                  model corrects them rather than leaving them to go stale.
                  A pack too small for a single long clip shows only the short
                  line, rather than offering somebody nought of something.
                */}
                {longClips(pack) >= 1 && (
                  <div style={{ fontFamily: MONO, fontSize: 11, color: "var(--text)", lineHeight: 1.6 }}>
                    {longClipsLine(pack)}
                  </div>
                )}
                <div style={{ fontFamily: MONO, fontSize: 10, color: "var(--muted)", lineHeight: 1.6 }}>
                  {longClips(pack) >= 1 ? "or " : ""}{shortShotsLine(pack)}
                </div>
                <button
                  className={isBest ? "btn-primary" : "btn-ghost"}
                  type="button"
                  onClick={() => buy(pack.key)}
                  disabled={buying !== null}
                  style={{ marginTop: "auto", opacity: buying !== null ? 0.6 : 1 }}
                >
                  {buying === pack.key ? "Redirecting..." : user ? "Buy " + pack.label : "Create account to buy"}
                </button>
              </div>
            );
          })}
        </div>

        {/*
          Everything a buyer needs at the moment they are deciding, directly
          under the buttons rather than at the bottom of the page. Every claim
          here is in the Terms and the Refund Policy already: nothing on this
          page promises something the written policy does not.
        */}
        <div style={{ ...body, fontSize: 11, marginTop: 16, maxWidth: 620 }}>
          One-time payment through Stripe. No subscription. Credits are deducted per second of
          output, and <strong style={{ color: "var(--text)", fontWeight: 400 }}>if a generation
          fails the credits come straight back</strong>. Bought credits by mistake and have not
          spent any? Email us within 7 days for a refund, see our{" "}
          <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => setPage("refunds")}>
            Refund Policy
          </span>.
        </div>

        {/*
          A signed-in buyer should not have to go and look up what they
          already have before deciding what to add to it.
        */}
        {user && typeof profile?.credits === "number" && (
          <div style={{ fontFamily: MONO, fontSize: 11, color: "var(--muted)", marginTop: 10 }}>
            You have {profile.credits} credits on this account.
          </div>
        )}

        {/* ---------------- what a clip costs ---------------- */}
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 64, paddingTop: 48 }}>
          <div style={{ ...label, marginBottom: 14 }}>What it costs to generate</div>
          <h2 style={h2}>Priced by the model you pick</h2>
          <div style={{ ...body, maxWidth: 560, marginBottom: 28 }}>
            Faster models cost less per second, flagship models cost more. A{" "}
            {showcaseSeconds}-second clip{showcaseIsHappyWan ? " with sound" : ""} on{" "}
            {shortLabel(showcase.key)}{showcaseIsHappyWan ? " (480p)" : ""} is{" "}
            {showcaseCredits} credits, about {money(exampleCents)} on the {best.label} pack.
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 1 }}>
            {GEN_MODELS.map((m) => {
              const secs = snapDuration(m.key, 5);
              return (
                <div
                  key={m.key}
                  style={{
                    borderTop: "1px solid var(--border)", padding: "14px 0",
                    display: "flex", justifyContent: "space-between", gap: 20, flexWrap: "wrap",
                  }}
                >
                  <div style={{ fontFamily: MONO, fontSize: 12, color: "var(--text)" }}>{m.label}</div>
                  <div style={{ fontFamily: MONO, fontSize: 11, color: "var(--muted)", whiteSpace: "nowrap" }}>
                    {m.costPerSecond} {m.costPerSecond === 1 ? "credit" : "credits"}/sec
                    <span style={{ opacity: 0.6 }}> &middot; {costOf(m.key, secs)} for {secs}s</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ---------------- free ---------------- */}
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 64, paddingTop: 48 }}>
          <div style={{ ...label, marginBottom: 14 }}>Free</div>
          <h2 style={h2}>The planning costs nothing</h2>
          <div style={{ ...body, maxWidth: 560 }}>
            Credits buy generation. Everything that happens before it does not: scene
            breakdowns, shot direction, coverage planning, continuity checks, and the{" "}
            <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => setPage("lot")}>
              Lot Supervisor
            </span>{" "}
            staging board, which needs no account at all. Watching films in the gallery is
            free and always will be.
          </div>
          <div style={{ marginTop: 22, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button className="btn-ghost" type="button" onClick={() => setPage("tools")}>See the tools</button>
            <button className="btn-ghost" type="button" onClick={() => setPage("lot")}>Open the Lot</button>
          </div>
        </div>

        {/* ---------------- selling ---------------- */}
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 64, paddingTop: 48 }}>
          <div style={{ ...label, marginBottom: 14 }}>If you sell</div>
          <h2 style={h2}>Creators keep 80&#37; of net revenue</h2>
          <div style={{ ...body, maxWidth: 560 }}>
            Every film streams free. Selling a full-quality download is optional, you set the
            price, and you keep 80&#37; of what is left after Stripe's processing fee. Tips and
            commissions arranged through the links on your profile go directly to you and we
            take nothing from those. The full terms are in the{" "}
            <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => setPage("terms")}>
              Terms of Service
            </span>{" "}
            and the{" "}
            <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => setPage("refunds")}>
              Refund Policy
            </span>.
          </div>
        </div>

        {/* ---------------- questions ---------------- */}
        {/*
          Four answers, each one a restatement of something already written in
          the Terms or the Refund Policy. Nothing here is new policy, and in
          particular there is no answer about credits expiring, because the
          written terms do not say and a pricing page is not the place to
          decide it.
        */}
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 64, paddingTop: 48 }}>
          <div style={{ ...label, marginBottom: 14 }}>Questions</div>
          <h2 style={h2}>The short answers</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 1, maxWidth: 620 }}>
            {[
              ["Is there a subscription?",
               "No. Credits are bought once and nothing recurs. There is no plan to cancel."],
              ["What if a generation fails?",
               "The credits come straight back. The Refund Policy sets out the cases where that happens, the most important being a job that fails on our side or the provider's."],
              ["Can I get a refund?",
               "If you bought credits and have not spent any, email us within 7 days and we will refund the purchase. A generation that ran is not refundable, because the cost was already incurred on our side."],
              ["Is tax added?",
               "Prices are in U.S. dollars and exclude any tax we are required to collect."],
            ].map(([q, a]) => (
              <div key={q} style={{ borderTop: "1px solid var(--border)", padding: "16px 0" }}>
                <div style={{ fontFamily: MONO, fontSize: 12, color: "var(--text)", marginBottom: 6 }}>{q}</div>
                <div style={{ ...body, fontSize: 12, margin: 0 }}>{a}</div>
              </div>
            ))}
          </div>
          <div style={{ ...body, fontSize: 11, marginTop: 18 }}>
            The full wording is in the{" "}
            <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => setPage("terms")}>
              Terms of Service
            </span>{" "}
            and the{" "}
            <span style={{ color: "var(--accent)", cursor: "pointer" }} onClick={() => setPage("refunds")}>
              Refund Policy
            </span>, which are what actually govern a purchase.
          </div>
        </div>

        {/* ---------------- classes ---------------- */}
        <div style={{ borderTop: "1px solid var(--border)", marginTop: 64, paddingTop: 48 }}>
          <div style={{ ...label, marginBottom: 14 }}>Teaching with it</div>
          <h2 style={h2}>Buying for a class?</h2>
          <div style={{ ...body, maxWidth: 560 }}>
            Email{" "}
            <a href={"mailto:" + SUPPORT} style={{ color: "var(--accent)" }}>{SUPPORT}</a>{" "}
            with how many students and roughly what you want them making, and we will sort out
            the credits between us. Students need their own accounts and must be 18 or older.
          </div>
        </div>

      </div>
    </div>
  );
}
