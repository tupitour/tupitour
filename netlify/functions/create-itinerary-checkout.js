const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Itinerary planning product (no guide, no bookings). Prices are fixed on the server:
// planning of 1, 2 or 3 days in USD, plus an optional fast delivery add-on (USD 20).
const PLAN_PRICES = { 1: 50, 2: 80, 3: 100 };
const RUSH_PRICE = 20;
const PAGES = { en: '/rio-itinerary-planning/', es: '/es/planificacion-itinerario-rio/' };

function clean(v, max) {
  v = String(v == null ? '' : v).replace(/[\u0000-\u001f]+/g, ' ').trim();
  return v.length > max ? v.slice(0, max - 3) + '...' : v;
}
function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s) && s.length <= 200; }

exports.handler = async function (event) {
  if (event.httpMethod !== 'POST') return { statusCode: 405, body: 'Method Not Allowed' };
  let b;
  try { b = JSON.parse(event.body); } catch (e) { return { statusCode: 400, body: JSON.stringify({ error: 'Invalid JSON' }) }; }

  const lang = b.lang === 'es' ? 'es' : 'en';
  const days = Number(b.days);
  if (!PLAN_PRICES[days]) return { statusCode: 400, body: JSON.stringify({ error: 'Invalid plan' }) };
  const rush = b.rush === true;
  const name = clean(b.name, 120);
  const email = clean(b.email, 200);
  if (!name || !isEmail(email)) return { statusCode: 400, body: JSON.stringify({ error: 'Name and a valid email are required' }) };
  if (b.accepted !== true) return { statusCode: 400, body: JSON.stringify({ error: 'Terms must be accepted' }) };
  const pdfLang = clean(b.pdfLang, 60) || (lang === 'es' ? 'Español' : 'English');

  const es = lang === 'es';
  const lineItems = [{
    price_data: {
      currency: 'usd',
      product_data: {
        name: es ? 'Planificación de itinerario en Río, ' + days + (days === 1 ? ' día' : ' días') : 'Rio itinerary planning, ' + days + (days === 1 ? ' day' : ' days'),
        description: es ? 'Itinerario personalizado en PDF por email. Sin guía y sin reservas.' : 'Personalized itinerary as a PDF by email. No guide, no bookings.'
      },
      unit_amount: PLAN_PRICES[days] * 100
    },
    quantity: 1
  }];
  if (rush) {
    lineItems.push({
      price_data: {
        currency: 'usd',
        product_data: { name: es ? 'Entrega rápida (hasta 12 horas)' : 'Fast delivery (within 12 hours)' },
        unit_amount: RUSH_PRICE * 100
      },
      quantity: 1
    });
  }
  const total = PLAN_PRICES[days] + (rush ? RUSH_PRICE : 0);

  const reqHost = String((event.headers && (event.headers['x-forwarded-host'] || event.headers.host)) || '').toLowerCase();
  const siteBase = /^(deploy-preview-\d+|[a-z0-9-]+)--tupitour\.netlify\.app$/.test(reqHost) ? 'https://' + reqHost : 'https://tupitour.com';
  const page = siteBase + PAGES[lang];

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'payment',
      locale: es ? 'es' : 'en',
      adaptive_pricing: { enabled: false },
      customer_email: email,
      metadata: {
        product: 'itinerary',
        lang: lang,
        guest_name: name,
        guest_email: email,
        days: String(days),
        rush: rush ? 'yes' : 'no',
        total_usd: String(total),
        pdf_lang: pdfLang,
        trip_dates: clean(b.tripDates, 200),
        travelers: clean(b.travelers, 200),
        interests: clean(b.interests, 480),
        pace: clean(b.pace, 100),
        budget: clean(b.budget, 200),
        lodging: clean(b.lodging, 200),
        notes: clean(b.notes, 480)
      },
      success_url: page + '?payment=success&session_id={CHECKOUT_SESSION_ID}',
      cancel_url: page + '?payment=cancelled'
    });
    return { statusCode: 200, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url: session.url }) };
  } catch (err) {
    console.error('Stripe error:', err.message);
    return { statusCode: 500, body: JSON.stringify({ error: 'Could not start checkout' }) };
  }
};

exports._test = { PLAN_PRICES, RUSH_PRICE };
