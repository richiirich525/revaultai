import { useEffect, useRef, useState } from "react";
import { CREDIT_PACKS, creditCheckoutUrl, priceLabel, perCreditLabel, bestValuePack } from "./lib/creditPacks.js";
import { affordableTake, shortLabel } from "./lib/genModels.js";
import { track } from "./lib/analytics.js";

/*
  OutOfCredits — RevaultAI

  What somebody sees when the shot they just set up costs more than they have.

  It replaced a 3.4-second toast. A toast was the wrong shape twice over: it
  vanished before anyone could act on it, and it offered nothing to act on,
  since "you can top up at the top of this page" asks a person who has just
  been interrupted to go and find the thing themselves.

  THE ORDER OF WHAT IS OFFERED

  The free way out comes before the three ways to pay. Somebody 30 credits
  short of a 45-second clip can almost always still run a 10-second one, and
  saying so is both more useful and more honest than three buttons that all
  ask for a card. It is placed after the packs in the markup only because the
  packs answer the heading directly; on screen it sits in the same panel and
  is impossible to miss.

  WHAT IT WILL NOT SAY

  Nothing about credits expiring, in either direction, because the Terms are
  silent on it and this panel is not the place to invent policy. No discount
  or urgency language. The per-credit comparison and the best-value tag are
  computed from creditPacks.js rather than written down, because the pack
  table has already been wrong once in public and marking a pack by hand is
  how that happens.
*/

export default function OutOfCredits({ cost, balance, model, seconds, user, notify, onUseSeconds, onDismiss, variant = "blocked" }) {
  const [buying, setBuying] = useState(null);

  // An unloaded profile is not an empty wallet. With the balance unknown
  // there is no shortfall to state and no sentence here that would be true.
  const known = typeof balance === "number" && typeof cost === "number";
  const shortfall = known ? cost - balance : 0;
  const showing = known && shortfall > 0;

  /*
    Counted once per appearance, and declared above the early return because
    a hook cannot sit behind one. The guard is inside instead, so a render
    that shows nothing records nothing.
  */
  const counted = useRef(false);
  useEffect(() => {
    if (!showing || counted.current) return;
    counted.current = true;
    track("credits_panel_viewed", { variant, cost, balance, shortfall });
  }, [showing, variant, cost, balance, shortfall]);

  if (!showing) return null;

  const best = bestValuePack();
  // The smallest pack that covers this shot on its own, so somebody who wants
  // exactly what they came for can see which one that is without arithmetic.
  const covers = CREDIT_PACKS
    .filter((p) => p.credits >= shortfall)
    .reduce((small, p) => (small === null || p.credits < small.credits ? p : small), null);

  const take = affordableTake(model, balance);
  const switching = take && take.key !== model;

  async function buy(packKey) {
    track("pack_clicked", { pack: packKey, source: "credits_panel", variant, signed_in: !!user });
    if (!user) { notify("Sign in to buy credits."); return; }
    setBuying(packKey);
    try {
      window.location.assign(await creditCheckoutUrl(packKey, user.id));
    } catch (err) {
      notify("Checkout failed: " + err.message);
      setBuying(null);
    }
  }

  return (
    <div className="oc-panel" role="status">
      <div className="oc-head">
        <div>
          {/*
            Two moments, one panel. "blocked" is somebody stopped before a shot
            they wanted; "spent" is somebody whose shot went through and who
            cannot afford the next one. The second has lost nothing and is not
            waiting on anything, so it does not need the shortfall in its
            heading and must not be told their prompt is safe, which would
            imply something had gone wrong.
          */}
          {variant === "spent" ? (
            <div className="oc-title">
              You have {balance} credits left.
              {seconds ? ` Another ${seconds}-second clip needs ${cost}.` : ` Another shot like that needs ${cost}.`}
            </div>
          ) : (
            <>
              <div className="oc-title">You need {shortfall} more credits for this shot.</div>
              <div className="oc-sub">
                This shot costs {cost} credits and you have {balance}. Your prompt is saved, so nothing is lost.
              </div>
            </>
          )}
        </div>
        <button className="oc-x" onClick={onDismiss} aria-label="Dismiss this message">&#215;</button>
      </div>

      <div className="oc-packs">
        {CREDIT_PACKS.map((pack) => {
          const shots = Math.floor((balance + pack.credits) / cost);
          const tag = pack.key === best.key
            ? "Best value, " + perCreditLabel(pack)
            : covers && pack.key === covers.key ? "Covers this shot" : null;
          return (
            <div className="oc-pack" key={pack.key}>
              <div className="oc-pack-credits">{pack.credits} credits for {priceLabel(pack)}</div>
              <div className="oc-pack-shots">
                {shots === 1 ? "1 more shot like this one" : shots + " more shots like this one"}
              </div>
              {tag && <div className="oc-pack-tag">{tag}</div>}
              <button
                className="btn-primary oc-pack-buy"
                disabled={buying !== null}
                onClick={() => buy(pack.key)}
              >
                {buying === pack.key ? "Redirecting..." : "Buy " + pack.label + " for " + priceLabel(pack)}
              </button>
            </div>
          );
        })}
      </div>

      {take && (
        <div className="oc-alt">
          <span className="oc-alt-text">
            No purchase needed to keep going: your {balance} credits make a {take.seconds}-second{" "}
            {shortLabel(take.key)} clip.
          </span>
          <button className="oc-alt-btn" onClick={() => onUseSeconds(take.key, take.seconds)}>
            {switching
              ? "Use " + take.seconds + " seconds on " + shortLabel(take.key)
              : "Use " + take.seconds + " seconds"}
          </button>
        </div>
      )}

      <div className="oc-fine">
        One-time payment through Stripe. No subscription. If a generation fails, the credits come back.
      </div>
      <div className="oc-fine">
        Bought credits by mistake and have not spent any? Email us within 7 days for a refund.{" "}
        <a href="/refunds" className="oc-link">Refund Policy</a>
      </div>
    </div>
  );
}
