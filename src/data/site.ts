// ============================================================================
// AIAUTOMY — Site-wide configuration
//
// Edit these values to change contact details, inquiry form options, pricing
// models and industries without touching component code.
// ============================================================================

export const SITE = {
  name: 'AIAUTOMY',
  url: 'https://www.aiautomy.com',
  tagline: 'Intelligent Digital Experiences. Engineered for Growth.',
  statement:
    'An AI and digital engineering studio building intelligent systems, premium websites and automation for businesses worldwide.',
  email: 'aiautomys@gmail.com',
  /** Legal entity behind the AIAUTOMY trading name (public Companies House record). */
  company: {
    legalName: 'NAEEMASSTYLE LTD',
    number: '16667411',
    jurisdiction: 'England and Wales',
    registerUrl: 'https://find-and-update.company-information.service.gov.uk/company/16667411',
    /** Registered office as shown on Companies House (not where the team works). */
    registeredOffice: 'Office 14057, 182-184 High Street North, East Ham, London, E6 2JA, United Kingdom',
  },
  founder: 'Naeema Tabassum',
  /** Where the team works from (remotely). */
  basedIn: 'Pakistan',
  /**
   * Only add social profiles here once the URL is confirmed. Empty entries
   * are not rendered anywhere on the site.
   */
  socials: [
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61594946579759' },
    { label: 'Instagram', href: 'https://www.instagram.com/aiautomy/' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@aiautomy' },
    { label: 'YouTube', href: 'https://www.youtube.com/@aiautomy' },
    { label: 'Pinterest', href: 'https://www.pinterest.com/aiautomy/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/aiautomy/' },
  ] as { label: string; href: string }[],
  /** Priority markets, used in structured data (areaServed). */
  areaServed: ['United Kingdom', 'United States', 'Pakistan', 'Canada', 'Australia', 'United Arab Emirates'],
};

// ---------------------------------------------------------------------------
// Inquiry form options
// ---------------------------------------------------------------------------

/**
 * Budget ranges shown in the inquiry form. These are planning ranges to help
 * scope a project — they are not official prices. Edit freely.
 */
export const BUDGET_RANGES = [
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000 – $10,000',
  '$10,000 – $25,000',
  '$25,000+',
  'Not sure yet',
];

export const TIMELINES = ['As soon as possible', 'Within 1 month', '1 – 3 months', '3 – 6 months', 'Flexible / exploring'];

export const REFERRAL_SOURCES = ['Google search', 'Social media', 'Referral / word of mouth', 'AI assistant (ChatGPT, Claude, etc.)', 'Marketplace / directory', 'Other'];

export const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'United Arab Emirates',
  'Ireland',
  'Germany',
  'France',
  'Netherlands',
  'Spain',
  'Italy',
  'Sweden',
  'Switzerland',
  'New Zealand',
  'Singapore',
  'Saudi Arabia',
  'India',
  'Pakistan',
  'South Africa',
  'Other',
];

// ---------------------------------------------------------------------------
// Pricing & engagement models
//
// `price` is shown verbatim. Only use a figure that is confirmed for the
// business. The three "Starting from" figures below were set by the owner on
// 4 Dec 2026 (lowered to win first clients). The Starter AI Chatbot ($149)
// was added by the owner on 11 Dec 2026 as an entry-level option.
// ---------------------------------------------------------------------------

export interface PricingModel {
  id: string;
  name: string;
  label: string;
  price: string;
  priceNote: string;
  description: string;
  includes: string[];
  cta: string;
  service?: string;
  featured?: boolean;
}

export const PRICING_MODELS: PricingModel[] = [
  {
    id: 'chatbot-starter',
    name: 'Starter AI Chatbot',
    label: 'Quick start',
    price: 'From $149',
    priceNote: 'Website FAQ chatbot · typically 3–5 days',
    description: 'A simple AI chatbot for your website that answers common customer questions 24/7 and collects enquiries — a low-cost way to start.',
    includes: ['Chat widget on your website', 'Trained on your FAQs & key pages', 'Lead capture to your email', 'Your brand colours & greeting', '7 days post-launch support'],
    cta: 'Start with a chatbot',
    service: 'ai-agents',
  },
  {
    id: 'starter',
    name: 'Starter Projects',
    label: 'Launch',
    price: 'From $499',
    priceNote: 'Business websites · typically 2–3 weeks',
    description: 'A focused, fast, professionally designed website or landing page that explains your offer and captures enquiries.',
    includes: ['Custom responsive design', 'SEO-ready structure & metadata', 'Inquiry form with lead capture', 'Deployment, domain & SSL setup', '14 days post-launch support'],
    cta: 'Start a website project',
    service: 'web-3d-development',
  },
  {
    id: 'business',
    name: 'Business Solutions',
    label: 'Most requested',
    price: 'From $699',
    priceNote: 'Custom AI agent · typically 2–4 weeks',
    description: 'A custom AI assistant grounded in your business knowledge, with human approval controls and an admin view.',
    includes: ['Knowledge setup from your documents', 'Tone & behaviour calibration', 'Human approval gates', 'Website or tool integration', 'Testing & launch support'],
    cta: 'Scope an AI agent',
    service: 'ai-agents',
    featured: true,
  },
  {
    id: 'advanced',
    name: 'Advanced AI Systems',
    label: 'Scale',
    price: 'From $1,299',
    priceNote: 'Website + AI + automation · typically 4–6 weeks',
    description: 'A connected system — premium website, AI agent and automated workflows working together.',
    includes: ['Premium website or web app', 'AI agent integration', 'Workflow & CRM automation', 'Admin dashboard', 'Priority launch support'],
    cta: 'Plan your system',
    service: 'business-automation',
  },
  {
    id: 'enterprise',
    name: 'Custom Enterprise Projects',
    label: 'Bespoke',
    price: 'Custom Quote',
    priceNote: 'Based on scope',
    description: 'Multi-agent architectures, SaaS products, 3D experiences and complex integrations scoped around your requirements.',
    includes: ['Discovery & technical architecture', 'Dedicated project roadmap', 'Security & data review', 'Phased delivery milestones'],
    cta: 'Request a scoping call',
    service: 'custom-engineering',
  },
  {
    id: 'retainer',
    name: 'Monthly Retainers',
    label: 'Ongoing growth',
    price: 'Custom Quote',
    priceNote: 'Based on scope',
    description: 'Continuous marketing, SEO, video or development capacity on a predictable monthly plan.',
    includes: ['Agreed monthly deliverables', 'Regular reporting', 'Flexible priorities', 'Direct communication'],
    cta: 'Discuss a retainer',
  },
  {
    id: 'maintenance',
    name: 'Ongoing Maintenance',
    label: 'Care',
    price: 'Custom Quote',
    priceNote: 'Based on scope',
    description: 'Updates, monitoring, fixes and improvements for websites, agents and automations after launch.',
    includes: ['Updates & security patches', 'Performance monitoring', 'Content & minor changes', 'Agent knowledge refreshes'],
    cta: 'Ask about maintenance',
  },
];

// ---------------------------------------------------------------------------
// Current offer — set by the owner on 4 Dec 2026. Shown on the home and
// pricing pages until `endsAt`, then hidden automatically.
// ---------------------------------------------------------------------------

export const OFFER = {
  id: 'free-ai-demo',
  eyebrow: 'Limited offer',
  title: 'Free AI chatbot demo',
  text: 'Tell us about your business and we will build a short demo of an AI chatbot for it, free, so you can see it working before you decide to buy.',
  endsLabel: 'Offer ends 31 January 2027',
  endsAt: '2027-01-31T23:59:59+05:00',
  cta: 'Claim your free demo',
  href: `/contact?services=ai-agents&brief=${encodeURIComponent('I would like the free AI chatbot demo for my business. ')}`,
};

export const offerIsLive = (now: Date = new Date()) => now.getTime() <= new Date(OFFER.endsAt).getTime();

// ---------------------------------------------------------------------------
// Industries — these are solution examples, not claims of past deployments.
// ---------------------------------------------------------------------------

export interface Industry {
  slug: string;
  name: string;
  summary: string;
  examples: string[];
  services: string[];
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'ecommerce-retail',
    name: 'Ecommerce & Retail',
    summary: 'Sell more with better listings, smarter stores and support that never sleeps.',
    examples: ['Product listing & SEO optimisation', 'AI shopping assistant for product questions', 'Order-status and returns support agent', 'Sales and inventory dashboards'],
    services: ['ecommerce-ai', 'ai-agents', 'ai-seo'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    summary: 'Respond to every enquiry and keep viewings moving.',
    examples: ['Property enquiry & qualification assistant', 'Viewing appointment workflows', 'Listing pages with 3D or video tours', 'Lead routing to the right agent'],
    services: ['ai-agents', 'lead-generation', 'web-3d-development'],
  },
  {
    slug: 'restaurants-hospitality',
    name: 'Restaurants & Hospitality',
    summary: 'Handle menus, bookings and FAQs without tying up staff.',
    examples: ['Menu, allergen & opening-hours assistant', 'Reservation request handling with staff approval', 'Event and group booking intake', 'Social video for menus and specials'],
    services: ['ai-agents', 'ai-video', 'web-3d-development'],
  },
  {
    slug: 'healthcare-admin',
    name: 'Healthcare Administration',
    summary: 'Reduce front-desk admin — never clinical decisions.',
    examples: ['Appointment request & reminder workflows', 'Administrative FAQ assistant', 'Intake form digitisation', 'Operational reporting'],
    services: ['business-automation', 'ai-agents', 'data-intelligence'],
  },
  {
    slug: 'professional-services',
    name: 'Professional Services',
    summary: 'Win and onboard clients with less admin.',
    examples: ['Client intake & qualification', 'Document extraction and summaries', 'Proposal and follow-up workflows', 'Credible, modern firm websites'],
    services: ['business-automation', 'lead-generation', 'web-3d-development'],
  },
  {
    slug: 'marketing-advertising',
    name: 'Marketing & Advertising',
    summary: 'Scale output for clients — including white-label delivery.',
    examples: ['White-label website & AI agent builds', 'AI video and creative production', 'Campaign reporting dashboards', 'Content calendar automation'],
    services: ['ai-video', 'ai-marketing', 'custom-engineering'],
  },
  {
    slug: 'education',
    name: 'Education',
    summary: 'Support learners and simplify enquiries and enrolment.',
    examples: ['Course & admissions FAQ assistant', 'Enrolment workflow automation', 'Explainer and course videos', 'Learning portal interfaces'],
    services: ['ai-agents', 'ai-video', 'custom-engineering'],
  },
  {
    slug: 'saas-technology',
    name: 'SaaS & Technology',
    summary: 'Ship product faster and support users at scale.',
    examples: ['In-app AI assistants', 'SaaS marketing sites and interfaces', 'Onboarding automation', 'Product analytics dashboards'],
    services: ['custom-engineering', 'web-3d-development', 'ai-agents'],
  },
  {
    slug: 'finance-operations',
    name: 'Finance & Business Operations',
    summary: 'Cleaner data and fewer manual reconciliations.',
    examples: ['Invoice and document data extraction', 'Reporting automation', 'KPI dashboards', 'Internal approval workflows'],
    services: ['data-intelligence', 'business-automation', 'custom-engineering'],
  },
  {
    slug: 'startups',
    name: 'Startups',
    summary: 'Move from idea to credible launch quickly.',
    examples: ['MVP and SaaS prototypes', 'Launch websites and pitch-ready demos', 'Early lead generation systems', 'Lean automation from day one'],
    services: ['custom-engineering', 'web-3d-development', 'lead-generation'],
  },
  {
    slug: 'local-businesses',
    name: 'Local Businesses',
    summary: 'Look professional online and capture every enquiry.',
    examples: ['Fast, mobile-first websites', 'Local SEO foundations', 'Booking and enquiry assistants', 'Short social videos'],
    services: ['web-3d-development', 'ai-seo', 'ai-agents'],
  },
];
