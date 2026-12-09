/*
  CheckoutBanner — RevaultAI

  Shown when Stripe sends a credit buyer back to the site.

  It replaced a 3.4-second toast, which was the wrong shape for this moment:
  the webhook that grants the credits is a separate request on its own timing,
  so the toast could easily come and go before the balance moved, leaving
  somebody who had just paid with nothing on screen and a number that still
  said what it said before they bought.

  ABOUT THE WORDING

  It does not say the credits have arrived, because at the moment this first
  renders they usually have not, and there is no way from the browser to know
  when they do: there is no client read of credit_transactions, and comparing
  balances has a wrong answer of its own when the webhook finishes before the
  page loads. So the balance is shown as a labeled readout of the balance,
  which is true whenever it is read and climbs on its own as the re-reads
  land, and the sentence about timing is the only claim made.
*/

export default function CheckoutBanner({ credits, onDismiss, onGenerate }) {
  return (
    <div className="rv-banner" role="status">
      <div className="rv-banner-main">
        <div className="rv-banner-title">Payment received. Thank you.</div>
        <div className="rv-banner-text">
          Your credits appear on your balance within a few seconds. Your prompt is saved,
          so you can pick up where you left off.
          {typeof credits === "number" && (
            <span className="rv-banner-chip">Balance: {credits} credits</span>
          )}
        </div>
      </div>
      <div className="rv-banner-side">
        <button className="btn-primary" onClick={onGenerate}>Back to the generator</button>
        <button className="rv-banner-x" onClick={onDismiss} aria-label="Dismiss this message">&#215;</button>
      </div>
    </div>
  );
}
