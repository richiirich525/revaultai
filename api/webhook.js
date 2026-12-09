// api/webhook.js — Vercel serverless function
// IMPORTANT: body parser must be disabled so Stripe can verify the raw body.
import Stripe from "stripe";
import { createClient } from "@supabase/supabase-js";

function requireEnv(n) {
  const v = process.env[n];
  if (!v) throw new Error("Missing env: " + n);
  return v;
}

// Disable Vercel's automatic body parsing for this route
export const config = {
  api: {
    bodyParser: false,
  },
};

function getRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end",  () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const stripe = new Stripe(requireEnv("STRIPE_SECRET_KEY"));
  const secret = requireEnv("STRIPE_WEBHOOK_SECRET");
  const sig    = req.headers["stripe-signature"];
  const raw    = await getRawBody(req);

  // Connect events may arrive on a second endpoint with its own signing
  // secret. Try the platform secret first, then the Connect one if it is set.
  let event;
  try {
    event = stripe.webhooks.constructEvent(raw, sig, secret);
  } catch (err) {
    const connectSecret = process.env.STRIPE_CONNECT_WEBHOOK_SECRET;
    if (!connectSecret) {
      return res.status(400).json({ error: "Webhook signature invalid: " + err.message });
    }
    try {
      event = stripe.webhooks.constructEvent(raw, sig, connectSecret);
    } catch (connectErr) {
      return res.status(400).json({ error: "Webhook signature invalid: " + connectErr.message });
    }
  }

  // A creator's payout account changed at Stripe — verification cleared, or a
  // new requirement appeared. Mirror it onto the profile so the UI is right
  // without waiting for them to open Settings and poll.
  if (event.type === "account.updated") {
    const account = event.data.object;
    const supabase = createClient(
      requireEnv("VITE_SUPABASE_URL"),
      requireEnv("SUPABASE_SERVICE_ROLE_KEY")
    );
    const { error: syncError } = await supabase
      .from("profiles")
      .update({
        stripe_payouts_enabled: !!account.payouts_enabled,
        stripe_details_submitted: !!account.details_submitted,
      })
      .eq("stripe_account_id", account.id);
    if (syncError) console.error("account.updated sync failed for", account.id, syncError);
    return res.status(200).json({ received: true });
  }

  if (event.type === "charge.refunded") {
    const charge = event.data.object;

    const sessions = await stripe.checkout.sessions.list({
      payment_intent: charge.payment_intent,
      limit: 1,
    });
    const refundedSession = sessions.data[0];
    const refundMeta = refundedSession?.metadata || {};

    if (refundMeta.type === "credit_purchase" && refundMeta.user_id) {
      const supabase = createClient(
        requireEnv("VITE_SUPABASE_URL"),
        requireEnv("SUPABASE_SERVICE_ROLE_KEY")
      );

      const granted = parseInt(refundMeta.credits, 10) || 0;
      const ratio = charge.amount ? charge.amount_refunded / charge.amount : 1;
      const toRevoke = Math.round(granted * ratio);

      const { data: revoked, error: revokeError } = await supabase.rpc("revoke_credits", {
        p_user_id: refundMeta.user_id,
        p_amount: toRevoke,
        p_reference: "refund_" + charge.id,
      });

      if (revokeError) {
        console.error("revoke_credits failed:", revokeError);
        return res.status(500).json({ error: "Revoke failed" });
      }
      console.log("Refund processed — revoked", revoked, "of", toRevoke, "credits");
    }

    return res.status(200).json({ received: true });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const meta = session.metadata || {};
    const { creation_id, user_id } = meta;

    if (meta.type === "credit_purchase" && user_id) {
      const supabase = createClient(
        requireEnv("VITE_SUPABASE_URL"),
        requireEnv("SUPABASE_SERVICE_ROLE_KEY")
      );

      const creditsToAdd = parseInt(meta.credits, 10) || 0;
      if (creditsToAdd > 0) {
        // rpc() resolves with { data, error } rather than throwing, so
        // discarding this returns 200 to Stripe on a failed grant. Stripe then
        // marks the event delivered and never retries, and somebody has paid
        // and received nothing, with nothing written down anywhere.
        //
        // A 500 makes Stripe retry on its own backoff. That is safe because
        // add_credits writes credit_transactions first and only moves the
        // balance when that insert actually took a row, so a replay of the
        // same checkout session grants once and no more.
        const { error: grantError } = await supabase.rpc("add_credits", {
          p_user_id: user_id,
          p_amount: creditsToAdd,
          p_reason: "purchase",
          p_session_id: session.id,
        });
        if (grantError) {
          console.error("[webhook] add_credits failed", {
            user_id,
            session_id: session.id,
            credits: creditsToAdd,
            error: grantError.message || grantError,
          });
          return res.status(500).json({ error: "credit grant failed" });
        }
      }
    } else if (creation_id && user_id) {
      const supabase = createClient(
        requireEnv("VITE_SUPABASE_URL"),
        requireEnv("SUPABASE_SERVICE_ROLE_KEY")
      );

      // Pull Stripe's actual fee from the charge's balance transaction,
      // so payouts can be computed on NET rather than gross
      let stripeFee = null;
      let amountNet = null;
      try {
        const pi = await stripe.paymentIntents.retrieve(session.payment_intent, {
          expand: ["latest_charge.balance_transaction"],
        });
        const bt = pi?.latest_charge?.balance_transaction;
        if (bt && typeof bt === "object") {
          stripeFee = bt.fee;
          amountNet = bt.net;
        }
      } catch (feeErr) {
        console.warn("Could not retrieve Stripe fee for session", session.id, feeErr.message);
      }

      await supabase.from("purchases").upsert(
        { user_id, creation_id, stripe_session_id: session.id, amount_total: session.amount_total, currency: session.currency, stripe_fee: stripeFee, amount_net: amountNet },
        // One row per sale. Keying this on (user_id, creation_id) meant a
        // buyer's second purchase of a film overwrote their first, taking the
        // first sale's session id with it and orphaning its payout row.
        { onConflict: "stripe_session_id" }
      );
    }
  }

  return res.status(200).json({ received: true });
}