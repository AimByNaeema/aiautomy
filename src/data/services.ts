// ============================================================================
// AIAUTOMY — Service catalog (single source of truth for the marketing site)
//
// Every services grid, the interactive explorer, the /services index, each
// /services/:slug detail page, the footer and the inquiry form read from this
// file. Edit copy here — not inside components.
//
// `leadInterest` maps each service onto the backend's existing
// project_leads.service_interest values, so new inquiries keep working with
// the current database and admin CRM without a migration.
// ============================================================================

import type { ServiceInterest } from '../types';

export type ServiceVisualKind =
  | 'web'
  | 'agents'
  | 'automation'
  | 'marketing'
  | 'video'
  | 'seo'
  | 'leads'
  | 'ecommerce'
  | 'data'
  | 'engineering';

export type ServiceGroup = 'Build' | 'Automate' | 'Grow';

export interface Service {
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  /** Optional page H1 when it should differ from the service name. */
  heroTitle?: string;
  /** Search-focused <title> text (brand suffix is added automatically). */
  seoTitle?: string;
  /** Search-focused meta description. Falls back to summary + tagline. */
  seoDescription?: string;
  /** Optional service-specific FAQ, shown on the page and as FAQPage data. */
  faqs?: { q: string; a: string; offerOnly?: boolean }[];
  group: ServiceGroup;
  tagline: string;
  summary: string;
  intro: string;
  capabilities: string[];
  outcomes: string[];
  idealFor: string[];
  note?: string;
  visual: ServiceVisualKind;
  /** Accent hue used for the card's subtle tint. Kept within the brand palette. */
  tint: 'orange' | 'blue' | 'ivory';
  leadInterest: ServiceInterest;
  /** Existing dedicated route for this service, if one exists. */
  legacyRoute?: string;
}

export const SERVICES: Service[] = [
  {
    number: '01',
    slug: 'web-3d-development',
    seoTitle: 'Website Design & 3D Web Development Services',
    title: 'AI Web & 3D Development',
    shortTitle: 'Web & 3D',
    group: 'Build',
    tagline: 'Websites that feel engineered, not assembled.',
    summary:
      'Premium business websites, interactive 3D experiences and web applications designed to convert visitors into enquiries.',
    intro:
      'We design and build fast, responsive websites and web applications — from focused landing pages to immersive 3D product experiences. Every build is planned around your audience, your conversion goals and long-term maintainability.',
    capabilities: [
      'Premium business websites',
      '3D interactive websites',
      'Animated landing pages',
      'Web applications',
      'Ecommerce websites',
      'SaaS interfaces',
      'UI/UX design',
      'Interactive product experiences',
      'Website redesign',
      'Responsive web development',
      'Conversion-focused landing pages',
      'Website performance optimization',
      'Website maintenance',
    ],
    outcomes: [
      'A site that clearly explains what you do and why it matters',
      'Fast loading on mobile and desktop',
      'Search-friendly structure from day one',
      'Enquiry forms connected to a real inbox or CRM',
    ],
    idealFor: ['New brands launching online', 'Businesses outgrowing a template site', 'Product launches that need a memorable first impression'],
    visual: 'web',
    tint: 'orange',
    leadInterest: 'web_development',
    legacyRoute: '/web-development',
  },
  {
    number: '02',
    slug: 'ai-agents',
    seoTitle: 'Custom AI Agent & AI Chatbot Development for Business',
    seoDescription:
      'Custom AI agents for support, sales, research and operations — grounded in your approved knowledge and supervised by your team.',
    title: 'AI Agents & Intelligent Assistants',
    shortTitle: 'AI Agents',
    group: 'Automate',
    tagline: 'Digital teammates that work inside clear rules.',
    summary:
      'Custom AI agents for support, sales, research and operations — grounded in your approved knowledge and supervised by your team.',
    intro:
      'AI agents can be configured to perform defined business tasks, answer from your approved knowledge, and interact with supported integrations such as CRMs, inboxes and booking tools. We design each agent with clear boundaries and human approval wherever an action matters.',
    capabilities: [
      'Custom AI agents',
      'AI digital employees',
      'AI customer support agents',
      'AI sales agents',
      'AI research agents',
      'AI ecommerce agents',
      'AI workflow agents',
      'Knowledge-based assistants',
      'Multi-agent systems',
      'AI assistants integrated with business tools',
      'Human-supervised autonomous workflows',
    ],
    outcomes: [
      'Faster first responses to customer questions',
      'Answers grounded in your own documents, not guesses',
      'Approval gates before sensitive actions',
      'An audit trail of what the agent did and why',
    ],
    idealFor: ['Teams answering the same questions every day', 'Businesses that need out-of-hours coverage', 'Operations with repeatable research or intake work'],
    note: 'Agents only use the knowledge and integrations you approve. Sensitive actions can always require a human decision.',
    visual: 'agents',
    tint: 'blue',
    leadInterest: 'custom_ai_agent',
    legacyRoute: '/ai-agents',
  },
  {
    number: '03',
    slug: 'business-automation',
    seoTitle: 'AI Business Automation Services — Workflow & CRM Automation',
    title: 'AI Business Automation',
    shortTitle: 'Automation',
    group: 'Automate',
    tagline: 'Remove the repetitive work between your tools.',
    summary:
      'Workflow, CRM and document automation that connects your apps, data and people so routine work runs reliably.',
    intro:
      'We map how work actually moves through your business, then automate the repetitive steps — routing leads, processing documents, updating records and producing reports — while keeping people in control of the decisions that matter.',
    capabilities: [
      'Workflow automation',
      'CRM automation',
      'Email automation',
      'Lead routing',
      'Customer onboarding automation',
      'Appointment workflows',
      'Document processing',
      'Data extraction',
      'Reporting automation',
      'API integrations',
      'Business process automation',
      'Repetitive task elimination',
    ],
    outcomes: ['Fewer manual hand-offs and copy-paste tasks', 'Consistent processes that do not depend on memory', 'Cleaner data across your tools', 'Time returned to higher-value work'],
    idealFor: ['Growing teams drowning in admin', 'Businesses using several disconnected tools', 'Processes with predictable, rule-based steps'],
    visual: 'automation',
    tint: 'orange',
    leadInterest: 'ai_automation',
  },
  {
    number: '04',
    slug: 'ai-marketing',
    seoTitle: 'AI Marketing Agency — Strategy, Campaigns & Social Media',
    title: 'AI Marketing & Growth',
    shortTitle: 'Marketing',
    group: 'Grow',
    tagline: 'Strategy first, then content that compounds.',
    summary:
      'Marketing strategy, AI-assisted campaigns and creative development grounded in real audience research.',
    intro:
      'We combine marketing strategy with AI-assisted production to help you show up consistently — positioning, content calendars, campaign creative and analytics that tell you what is actually working.',
    capabilities: [
      'Marketing strategy',
      'AI-assisted marketing campaigns',
      'Social media content strategy',
      'Content calendars',
      'Campaign creatives',
      'Audience research',
      'Brand positioning',
      'Marketing analytics',
      'Email campaigns',
      'Paid advertising creative development',
      'Conversion strategy',
    ],
    outcomes: ['A clear message for a clearly defined audience', 'A repeatable content rhythm', 'Creative assets ready for each channel', 'Reporting focused on meaningful metrics'],
    idealFor: ['Brands posting without a plan', 'Launches that need a campaign', 'Teams that want more output without lowering quality'],
    visual: 'marketing',
    tint: 'ivory',
    leadInterest: 'other',
  },
  {
    number: '05',
    slug: 'ai-video',
    seoTitle: 'AI Video Production — Product Ads, Reels & Explainer Videos',
    title: 'AI Video & Creative Production',
    shortTitle: 'AI Video',
    group: 'Grow',
    tagline: 'Cinematic content at the speed of social.',
    summary:
      'AI-assisted product ads, reels, explainers, avatars and voiceovers produced for each platform.',
    intro:
      'We produce short-form and long-form video using a mix of AI generation, motion design and careful editing — product promos, social reels, explainers and avatar-led content, formatted correctly for every channel.',
    capabilities: [
      'Cinematic AI videos',
      'AI product advertisements',
      'Social media reels',
      'TikTok videos',
      'YouTube content',
      'Explainer videos',
      'AI avatars',
      'AI voiceovers',
      'Motion graphics',
      'Product promotional videos',
      'Short-form video packages',
    ],
    outcomes: ['Platform-ready formats and aspect ratios', 'Consistent brand look across videos', 'Faster turnaround on content batches', 'Assets you own and can reuse'],
    idealFor: ['Ecommerce products that need demos', 'Brands growing on TikTok, Reels or YouTube', 'Explaining a service quickly and clearly'],
    note: 'We use licensed or client-owned assets, and AI avatars or voices only with appropriate rights and consent.',
    visual: 'video',
    tint: 'orange',
    leadInterest: 'other',
  },
  {
    number: '06',
    slug: 'ai-seo',
    seoTitle: 'AI SEO Services — SEO Audits, Keyword Research & On-Page SEO',
    title: 'AI SEO & Search Visibility',
    shortTitle: 'AI SEO',
    group: 'Grow',
    tagline: 'Be easier to find by the people already searching.',
    summary:
      'Technical, on-page and content SEO that improves how search engines understand and present your business.',
    intro:
      'We audit your site, research how customers search, and fix what holds you back — technical issues, on-page structure, content gaps and product listings — with transparent reporting on what changed.',
    capabilities: [
      'SEO audits',
      'Keyword research',
      'Competitor analysis',
      'On-page SEO',
      'Technical SEO',
      'Content strategy',
      'Ecommerce SEO',
      'Product listing SEO',
      'Search performance reporting',
      'SEO opportunity identification',
    ],
    outcomes: ['A prioritised list of fixes with clear reasoning', 'Pages structured around real search intent', 'Cleaner technical foundations', 'Reporting you can understand'],
    idealFor: ['Sites with little organic traffic', 'Stores with thin product pages', 'Businesses entering new markets'],
    note: 'No one can guarantee rankings. We focus on the work that gives your site the best chance to earn visibility.',
    visual: 'seo',
    tint: 'blue',
    leadInterest: 'other',
  },
  {
    number: '07',
    slug: 'lead-generation',
    seoTitle: 'AI Lead Generation & Sales Pipeline Systems',
    title: 'AI Lead Generation & Sales Systems',
    shortTitle: 'Lead Gen',
    group: 'Grow',
    tagline: 'A pipeline that qualifies itself.',
    summary:
      'Prospect research, qualification and follow-up workflows that help your team spend time on the right conversations.',
    intro:
      'We build responsible lead systems — ideal-customer research, capture forms, qualification logic, CRM pipelines and personalised follow-ups — so good-fit prospects never slip through and your team focuses on real opportunities.',
    capabilities: [
      'Prospect research',
      'Lead qualification',
      'Ideal customer identification',
      'Sales pipeline systems',
      'CRM integration',
      'Outreach personalization',
      'Follow-up workflows',
      'Lead capture systems',
      'Sales process automation',
    ],
    outcomes: ['A clearly defined ideal customer profile', 'Leads scored and routed automatically', 'Consistent, timely follow-up', 'Visibility into pipeline health'],
    idealFor: ['Service businesses relying on referrals', 'Sales teams without a clear process', 'Founders doing sales alongside everything else'],
    note: 'We build compliance-aware outreach only. No spam, purchased lists or unauthorised bulk messaging.',
    visual: 'leads',
    tint: 'ivory',
    leadInterest: 'other',
  },
  {
    number: '08',
    slug: 'ecommerce-ai',
    seoTitle: 'AI Chatbot & Shopify Growth for Ecommerce Stores',
    seoDescription:
      'Shopify and Etsy sellers: get an AI chatbot, faster product listings and store fixes that turn visitors into buyers. Free chatbot demo until 31 Jan 2027.',
    title: 'Ecommerce AI Solutions',
    heroTitle: 'AI chatbots and growth systems for Shopify and Etsy stores',
    shortTitle: 'Ecommerce',
    group: 'Grow',
    tagline: 'Smarter stores, from listing to checkout.',
    summary:
      'Shopify builds, marketplace growth and AI-assisted research, listing and conversion optimisation for online sellers.',
    intro:
      'We help ecommerce brands build better stores and sell more effectively across Shopify, Etsy, Amazon and eBay — from product research and listing optimisation to pricing intelligence, analytics and store automation.',
    capabilities: [
      'Shopify development',
      'Etsy growth strategy',
      'Amazon marketplace support',
      'eBay support',
      'Ecommerce website development',
      'Product research',
      'Market analysis',
      'Product listing optimization',
      'Product SEO',
      'Pricing intelligence',
      'Conversion optimization',
      'Customer analytics',
      'Store automation',
      'Marketing automation',
    ],
    outcomes: ['Product pages that answer buyer questions', 'Listings optimised for marketplace search', 'Clear view of what sells and why', 'Less manual store admin'],
    idealFor: ['New stores getting started', 'Sellers expanding to more marketplaces', 'Brands with traffic but weak conversion'],
    visual: 'ecommerce',
    tint: 'orange',
    leadInterest: 'ecommerce_solution',
    faqs: [
      {
        q: 'Can I try an AI chatbot for my store before paying?',
        a: 'Yes. Until 31 January 2027 we build a short demo of an AI chatbot for your store, free, so you can see it answer real shopper questions before you decide to buy.',
        offerOnly: true,
      },
      {
        q: 'Do you work with both Shopify and Etsy stores?',
        a: 'Yes. On Shopify a chat widget can sit on your product pages and answer from your catalogue and policies. Etsy does not allow your own chat widget, so for Etsy we set up an assistant that drafts replies from your listings and policies for you to check and send.',
      },
      {
        q: 'Do you work with stores outside the UK?',
        a: 'Yes. We work remotely with online stores worldwide, including the US, UK, Canada, Australia and the UAE.',
      },
      {
        q: 'Do I own what you build?',
        a: 'Yes. Agreed code, content and assets are yours once the project is complete.',
      },
      {
        q: 'How fast do you reply to an enquiry?',
        a: 'We usually reply within one business day with clear next steps.',
      },
    ],
  },
  {
    number: '09',
    slug: 'data-intelligence',
    seoTitle: 'AI Dashboards & Business Intelligence Services',
    title: 'AI Data & Business Intelligence',
    shortTitle: 'Data & BI',
    group: 'Automate',
    tagline: 'Turn scattered numbers into decisions.',
    summary:
      'Dashboards, reporting and analysis that show how your business is really performing.',
    intro:
      'We bring your data together into clear dashboards and reports — sales, customers, marketing and operations — and use AI-assisted analysis to highlight trends and opportunities worth acting on.',
    capabilities: [
      'Business analytics dashboards',
      'Sales reporting',
      'Customer behavior analysis',
      'KPI dashboards',
      'Data visualization',
      'Market intelligence',
      'Performance analysis',
      'Growth opportunity identification',
      'Custom business reporting',
    ],
    outcomes: ['One trusted view of key metrics', 'Reports that update themselves', 'Early warning on what is changing', 'Data your team actually uses'],
    idealFor: ['Owners making decisions from spreadsheets', 'Teams with data spread across tools', 'Businesses preparing to scale'],
    visual: 'data',
    tint: 'blue',
    leadInterest: 'custom_digital_solution',
  },
  {
    number: '10',
    slug: 'custom-engineering',
    seoTitle: 'Custom AI Software & SaaS Development',
    title: 'Custom AI & Digital Engineering',
    shortTitle: 'Custom Systems',
    group: 'Build',
    tagline: 'When off-the-shelf stops fitting.',
    summary:
      'Custom software, internal tools, AI-powered applications and SaaS products engineered around your business.',
    intro:
      'For problems that templates cannot solve, we engineer tailored systems — internal tools, AI-powered applications, databases, integrations and full SaaS products — with secure architecture and clean, maintainable code.',
    capabilities: [
      'Custom software development',
      'Internal business tools',
      'AI-powered dashboards',
      'Custom API integrations',
      'Database systems',
      'AI-powered applications',
      'Multi-agent architectures',
      'SaaS product development',
      'Digital transformation',
      'Tailored business solutions',
    ],
    outcomes: ['Software shaped around how you work', 'Secure, role-based access to data', 'Systems that scale with you', 'Ownership of agreed deliverables'],
    idealFor: ['Founders building a digital product', 'Operations stuck on spreadsheets', 'Agencies needing white-label development'],
    visual: 'engineering',
    tint: 'ivory',
    leadInterest: 'custom_digital_solution',
  },
];

export const getServiceBySlug = (slug: string | undefined) => SERVICES.find((s) => s.slug === slug);

export const SERVICE_GROUPS: { id: ServiceGroup; label: string; description: string }[] = [
  { id: 'Build', label: 'Build', description: 'Websites, 3D experiences and custom software.' },
  { id: 'Automate', label: 'Automate', description: 'AI agents, workflows and business intelligence.' },
  { id: 'Grow', label: 'Grow', description: 'Marketing, video, SEO, sales and ecommerce.' },
];

/** Canonical URL for a service (keeps the established /ai-agents and /web-development URLs). */
export const serviceHref = (s: Pick<Service, 'slug' | 'legacyRoute'>) => s.legacyRoute ?? `/services/${s.slug}`;
