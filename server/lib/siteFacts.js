// Published facts the public chat assistant is allowed to repeat.
//
// These mirror PRICING_MODELS and OFFER in src/data/site.ts, which is what the
// website itself shows on /pricing and the home page. They live here (server
// side) instead of being sent by the browser, so a visitor cannot change what
// the assistant says about prices. Keep the two files in sync whenever the
// owner changes a price or an offer.

export const PUBLISHED_PRICES = [
  { name: 'Starter AI Chatbot (simple website FAQ chatbot with lead capture)', price: 'From $149', note: 'typically 3–5 days' },
  { name: 'Starter Projects (business website or landing page)', price: 'From $499', note: 'typically 2–3 weeks' },
  { name: 'Business Solutions (custom AI agent with business knowledge, tool or store integrations and approval controls)', price: 'From $699', note: 'typically 2–4 weeks' },
  { name: 'Advanced AI Systems (website + AI agent + automation)', price: 'From $1,299', note: 'typically 4–6 weeks' },
  { name: 'Custom enterprise projects, monthly retainers, ongoing maintenance', price: 'Custom quote', note: 'based on scope' },
];

export const CURRENT_OFFER = {
  title: 'Free AI chatbot demo',
  text: 'Tell us about your business and we will build a short demo of an AI chatbot for it, free, so you can see it working before you decide to buy.',
  endsLabel: '31 January 2027',
  endsAt: '2027-01-31T23:59:59+05:00',
  howToClaim: 'Use the "Claim your free demo" button on the home page or pricing page, or the contact form at https://www.aiautomy.com/contact',
};

export function offerIsLive(now = new Date()) {
  return now.getTime() <= new Date(CURRENT_OFFER.endsAt).getTime();
}

export function buildPricingFacts(now = new Date()) {
  const prices = PUBLISHED_PRICES.map((p) => `- ${p.name}: ${p.price} (${p.note})`).join('\n');
  const offer = offerIsLive(now)
    ? `Current offer: ${CURRENT_OFFER.title}. ${CURRENT_OFFER.text} Ends ${CURRENT_OFFER.endsLabel}. How to claim: ${CURRENT_OFFER.howToClaim}.`
    : 'There is no special offer running right now.';
  return `Published starting prices (as shown on https://www.aiautomy.com/pricing):
${prices}
These are launch prices. The final price depends on the project's scope and is
confirmed by the team in a written quote.

${offer}`;
}
