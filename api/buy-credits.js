import Stripe from 'stripe';

// Server-side pack definitions — the client only sends a pack name,
// never a price or credit amount, so it can't be tampered with.
// Exported so api/verify-packs.js can diff it against the table the browser
// displays, and against the amounts Stripe will actually charge.
export const CREDIT_PACKS = {
  starter: {
    priceId: 'price_1ThLEpQOsoMQrPgCnV1owEAo', // $5
    credits: 50,
  },
  creator: {
    priceId: 'price_1ThLEkQOsoMQrPgCp5U5OhuI', // $15
    credits: 200,
  },
  studio: {
    priceId: 'price_1U6FZmQOsoMQrPgCRlafdQWp', // $32
    credits: 500,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      console.error('buy-credits: STRIPE_SECRET_KEY is not set');
      return res.status(500).json({ error: 'Checkout is not configured.' });
    }
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
    const { pack, userId, quantity, returnTo } = req.body;

    const selected = CREDIT_PACKS[pack];
    if (!selected) {
      return res.status(400).json({ error: 'Invalid credit pack' });
    }
    if (!userId) {
      return res.status(400).json({ error: 'Missing user' });
    }

    /*
      More than one pack in a single payment.

      This existed because of schools. A class of fifteen needs fifteen packs,
      and with quantity pinned at one that was fifteen separate checkouts,
      fifteen card charges and fifteen receipts, which no purchasing office
      will do. An ordinary buyer still sends no quantity and still gets one.

      The cap is deliberate rather than arbitrary: a hundred packs is $3,200,
      past any class size, and a quantity typed by mistake should fail here
      rather than on somebody's card.
    */
    const qty = quantity === undefined || quantity === null ? 1 : Number(quantity);
    if (!Number.isInteger(qty) || qty < 1 || qty > 100) {
      return res.status(400).json({ error: 'Quantity must be a whole number from 1 to 100' });
    }

    /*
      The webhook grants metadata.credits and a refund revokes the same field,
      so the total has to be written here. Sending quantity to Stripe and
      leaving credits at one pack would charge for fifteen and deliver one.
    */
    /*
      Where to put the buyer down afterwards.

      Both of these used to be the homepage, which meant somebody who ran out
      of credits mid-shot came back to the marketing page with their prompt
      gone. The browser now says which page it sent them from.

      An allowlist rather than the value as given: anything echoed into a
      redirect that Stripe will follow is an open redirect if it is not pinned
      to a known set. A page that is not on the list falls back to the
      generator, which is where all but a handful of these start.
    */
    const RETURNS_TO = ['/generate', '/settings', '/pricing', '/ai-video-generator'];
    const back = RETURNS_TO.includes(returnTo) ? returnTo : '/generate';

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{ price: selected.priceId, quantity: qty }],
      success_url: `https://www.revaultai.com${back}?credits=success`,
      cancel_url: `https://www.revaultai.com${back}?credits=canceled`,
      metadata: {
        type: 'credit_purchase',
        user_id: userId,
        credits: String(selected.credits * qty),
        packs: String(qty),
      },
    });

    return res.status(200).json({ url: session.url });
  } catch (err) {
    console.error('buy-credits error:', err);
    return res.status(500).json({ error: 'Could not start checkout' });
  }
}