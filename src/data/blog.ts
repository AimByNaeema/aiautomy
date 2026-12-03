// ============================================================================
// Blog — articles written from our own experience and published facts.
//
// Rules for anything added here (same as the rest of the site):
//   - no invented clients, statistics, results or quotes
//   - prices only from PRICING_MODELS (src/data/site.ts), as starting points
//   - no promises of rankings, traffic or sales
// Each post is plain data, rendered by BlogPostPage and prerendered at
// /blog/<slug>. Add the slug to scripts/prerender.mjs and public/sitemap.xml.
// ============================================================================

export type BlogBlock =
  | { type: 'p'; text: string }
  | { type: 'h2'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'cta'; text: string; href: string; label: string };

export interface BlogPost {
  slug: string;
  title: string;
  /** Meta description and card summary (under ~160 characters). */
  description: string;
  datePublished: string; // YYYY-MM-DD
  readMinutes: number;
  topic: string;
  body: BlogBlock[];
}

export const BLOG_AUTHOR = 'Naeema Tabassum';

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'what-we-learned-building-a-social-media-ai-agent',
    title: 'What we learned building Relay, our own social media AI agent',
    description:
      'Lessons from building and running Relay, the AI agent that posts for our own online store on Facebook, Instagram, Pinterest and YouTube Shorts.',
    datePublished: '2026-12-03',
    readMinutes: 6,
    topic: 'AI agents',
    body: [
      { type: 'p', text: 'Relay is a social media AI agent we built for our own business. It prepares posts, product images and short videos for our online store, Digital Studio By Naeema, and publishes them on a schedule to Facebook, Instagram, Pinterest and YouTube Shorts. We built it for ourselves first, so every lesson below comes from running it on a real store — not from a demo.' },
      { type: 'h2', text: '1. Write the rules before you write the prompts' },
      { type: 'p', text: 'The most useful part of Relay is not the AI model. It is the short list of rules it is never allowed to break. Ours started small and grew as we watched it work:' },
      { type: 'list', items: [
        'Only post products that are live in the store. Products still in draft are never posted, so nobody can click through to something they cannot buy.',
        'Never post the same product twice on the same platform.',
        'Follow each platform’s own format instead of sending one image everywhere.',
      ] },
      { type: 'p', text: 'These rules live in code, not only in the prompt. A language model can be asked to follow a rule; a check in code makes sure it does.' },
      { type: 'h2', text: '2. Every platform is a different product' },
      { type: 'p', text: 'Posting “everywhere” sounds like one feature. In practice each platform needed its own decisions. Pinterest pins work best as tall images, so Relay makes vertical pins with the product on top and a coloured band underneath for the name and the store address. Facebook and Instagram images carry a watermark, because we sell digital designs and do not want the clean file copied from a post; on Pinterest we chose not to watermark. Short videos go to YouTube Shorts and are planned for TikTok.' },
      { type: 'p', text: 'If you are planning a social media agent, list your platforms and decide the format, size and rules for each one before any code is written.' },
      { type: 'h2', text: '3. Platform approval takes longer than the build' },
      { type: 'p', text: 'Publishing through official APIs means applying for access, and each platform reviews apps in its own way. Our first Pinterest app application was turned down; we appealed and applied again with a second app, which was approved. TikTok lets developers test privately in a sandbox before a full review. Plan for this waiting time — it can be longer than building the agent itself.' },
      { type: 'h2', text: '4. Choose video you can afford to make every day' },
      { type: 'p', text: 'Fully AI-generated video looks impressive, but making one every day adds up quickly. For daily posting we chose template-based videos instead: generated product images with slow pan-and-zoom movement, cross-fades and text on screen. They are cheap to produce, consistent with the brand and easy to change. Cinematic AI video is still an option for campaigns where it is worth the cost.' },
      { type: 'h2', text: '5. Free tiers have limits — design for them' },
      { type: 'p', text: 'Relay runs on modest infrastructure. When we reached the storage limit of a free database plan, the right fix was not to upgrade straight away but to change how the agent stores generated media, keeping only what it still needs. Thinking about storage, image sizes and clean-up from the start saves money later.' },
      { type: 'h2', text: 'What this means for your business' },
      { type: 'p', text: 'A social media agent can take a lot of repetitive work off your team, but the value comes from clear rules, platform-specific formats and sensible costs — not from the AI model alone. If you would like an agent like Relay for your own brand, we can scope it with you.' },
      { type: 'cta', text: 'Thinking about a social media agent for your business?', href: '/contact?services=ai-agents', label: 'Talk to us about it' },
    ],
  },
  {
    slug: 'ai-agent-vs-chatbot',
    title: 'AI agent vs chatbot: what is the difference, and which does your business need?',
    description:
      'A plain-English guide to the difference between a chatbot and an AI agent, with examples of when each one is the right choice for a small business.',
    datePublished: '2026-12-03',
    readMinutes: 5,
    topic: 'AI agents',
    body: [
      { type: 'p', text: '“Chatbot” and “AI agent” are often used as if they mean the same thing. They overlap, but the difference matters when you are deciding what to build — and what to pay for.' },
      { type: 'h2', text: 'A chatbot answers' },
      { type: 'p', text: 'A chatbot is built for conversation. A customer asks a question and it replies — about opening hours, delivery times, prices, returns or how a service works. A modern AI chatbot can answer in natural language from your own documents instead of a fixed script, which makes it far more useful than the old button-based bots.' },
      { type: 'p', text: 'What it usually does not do is take action on its own. If the answer needs someone to check an order, change a booking or issue a refund, the chatbot passes the conversation to a person.' },
      { type: 'h2', text: 'An AI agent acts' },
      { type: 'p', text: 'An AI agent can also talk, but its main job is to complete tasks using your tools: look up an order, prepare a reply for your approval, update a CRM record, create a social media post or route a new enquiry to the right person. It works through a defined set of steps and tools, and it can run on a schedule as well as in a chat.' },
      { type: 'p', text: 'Because an agent can change things, it needs clear limits. Good agents are told exactly which actions they may take alone and which always need a person to approve them.' },
      { type: 'h2', text: 'Which one do you need?' },
      { type: 'list', items: [
        'Mostly answering the same questions again and again? Start with a chatbot grounded in your own content.',
        'Spending hours on repeat tasks across several tools — copying data, preparing replies, posting content? An AI agent is the better fit.',
        'Not sure yet? Start with a chatbot and add agent actions later, one approved task at a time.',
      ] },
      { type: 'h2', text: 'Questions to ask before you build either' },
      { type: 'list', items: [
        'Which questions or tasks take the most time each week?',
        'Where does the correct information live today — website, documents, spreadsheets, a store?',
        'Which actions must always be checked by a person?',
        'How will you review what the assistant said or did?',
      ] },
      { type: 'p', text: 'Clear answers to these four questions make any AI project faster, cheaper and safer to launch.' },
      { type: 'cta', text: 'Want help deciding between a chatbot and an agent?', href: '/ai-agents', label: 'Explore AI agents' },
    ],
  },
  {
    slug: 'how-much-does-an-ai-chatbot-cost',
    title: 'How much does a custom AI chatbot or agent cost for a small business?',
    description:
      'What drives the cost of a custom AI chatbot or agent, what you should get for your money, and our published starting prices.',
    datePublished: '2026-12-03',
    readMinutes: 5,
    topic: 'Pricing',
    body: [
      { type: 'p', text: 'There is no single price for “an AI chatbot”. A simple assistant that answers questions from your website costs far less than an agent connected to your store, CRM and inbox. Here is what actually changes the price, so you can compare quotes properly.' },
      { type: 'h2', text: 'What drives the cost' },
      { type: 'list', items: [
        'Knowledge setup: how many documents, pages and products the assistant must learn from, and how messy they are.',
        'Integrations: every tool it connects to — a store, booking system, CRM, email or spreadsheet — adds work and testing.',
        'Actions: answering questions is simpler than taking actions such as preparing refunds or updating records.',
        'Approval rules: deciding which actions need a person, and building the screens to approve them.',
        'Channels: a website chat widget is one channel; WhatsApp, Instagram or email are more.',
        'Testing and launch support: real questions from real customers always reveal gaps that need fixing.',
      ] },
      { type: 'h2', text: 'Our published starting prices' },
      { type: 'p', text: 'We publish starting points so you can plan before talking to us. A custom AI agent starts from $2,400 and typically takes two to four weeks; it includes knowledge setup from your documents, tone and behaviour calibration, human approval gates, integration with your website or a tool, and testing with launch support. A combined website, AI agent and automation project starts from $3,800 and typically takes four to six weeks. Larger systems are quoted after a short discovery.' },
      { type: 'p', text: 'These are starting points, not fixed quotes: the final price depends on the scope above, and we confirm it in writing before any work begins.' },
      { type: 'h2', text: 'Ongoing costs to plan for' },
      { type: 'p', text: 'Most AI assistants also have running costs: the AI model usage itself, hosting, and any paid tools they connect to. These depend on how many conversations or tasks the assistant handles. Ask any provider to explain these separately from the build price, and to tell you who owns the accounts.' },
      { type: 'h2', text: 'How to compare quotes' },
      { type: 'list', items: [
        'Is the assistant grounded in your own content, or does it answer from general knowledge?',
        'Which actions can it take, and which need approval?',
        'Who owns the code, the data and the AI accounts after launch?',
        'What support is included after launch, and for how long?',
      ] },
      { type: 'cta', text: 'See every starting price in one place.', href: '/pricing', label: 'View pricing' },
    ],
  },
];

export const getPostBySlug = (slug: string) => BLOG_POSTS.find((p) => p.slug === slug);
