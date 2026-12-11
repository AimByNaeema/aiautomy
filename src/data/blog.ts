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
    slug: 'ai-chatbot-for-shopify-and-etsy-stores',
    title: 'Does your Shopify or Etsy store need an AI chatbot? What it can and cannot do',
    description:
      'A practical guide for Shopify and Etsy sellers: which shopper questions an AI chatbot can answer, where Etsy is different, and what to set up first.',
    datePublished: '2026-12-04',
    readMinutes: 6,
    topic: 'Ecommerce AI',
    body: [
      { type: 'p', text: 'We run our own Shopify store, Digital Studio By Naeema, and our own Etsy shops, so we answer the same shopper questions you do: Is this a digital download? Which file formats are included? Can I use it for my business? When will my order arrive? An AI chatbot can take many of these off your plate — but only if it is set up around your real products and policies.' },
      { type: 'h2', text: 'Questions a store chatbot handles well' },
      { type: 'list', items: [
        'Product questions: sizes, materials, colours, what is included, file formats for digital products.',
        'Policy questions: shipping times, returns, refunds and licences, answered from your own policy pages.',
        'Finding the right product: “I need a birthday invitation I can edit myself” — and a link to the matching listing.',
        'After-hours enquiries: a shopper gets an answer at 2am instead of waiting until you wake up.',
      ] },
      { type: 'h2', text: 'What it should not do alone' },
      { type: 'p', text: 'Refunds, discounts, custom orders and complaints need a person. A good store assistant recognises these, collects the details and hands them to you — it never promises a refund or invents a discount code. If a chatbot is allowed to make promises, sooner or later it will make one you cannot keep.' },
      { type: 'h2', text: 'Shopify and Etsy are different' },
      { type: 'p', text: 'On Shopify you control your storefront, so a chat widget can sit on every product page and answer from your catalogue, policies and FAQs. With the right connection it can also check order status for a customer.' },
      { type: 'p', text: 'Etsy does not let sellers add their own code or chat widgets to shop pages, and buyers contact you through Etsy messages. For Etsy, the practical option is an assistant that drafts replies from your listings and policies, which you check and send yourself. It still saves time, because the slow part — finding the right answer and writing it clearly — is done for you.' },
      { type: 'h2', text: 'What to prepare before you add one' },
      { type: 'list', items: [
        'An up-to-date FAQ, shipping policy and returns or refund policy — the chatbot can only be as accurate as these pages.',
        'Clear product descriptions that say exactly what the buyer receives.',
        'A list of the questions you answer most often each week.',
        'A short list of things only you decide: refunds, discounts, custom work, complaints.',
      ] },
      { type: 'h2', text: 'How to judge whether it is working' },
      { type: 'p', text: 'Read the conversations. In the first weeks, check what shoppers asked, what the assistant answered, and where it handed over to you. Every wrong or missing answer usually points to a gap in your product pages or policies — fixing it there improves both the chatbot and the store.' },
      { type: 'cta', text: 'We build a short, free AI chatbot demo for your store so you can see it answer real questions before you decide.', href: '/contact?services=ai-agents', label: 'Ask for your free demo' },
    ],
  },
  {
    slug: 'etsy-seo-titles-tags-attributes',
    title: 'Etsy SEO for sellers: titles, tags and attributes that help listings get found',
    description:
      'How Etsy search matches listings to shoppers, and a simple checklist for titles, 13 tags, categories, attributes, descriptions and your first photo.',
    datePublished: '2026-12-04',
    readMinutes: 6,
    topic: 'SEO',
    body: [
      { type: 'p', text: 'Etsy search works in two broad steps. First it finds every listing whose words match what the shopper typed. Then it decides the order, using signals such as how relevant each listing is, how shoppers have responded to it and how well the shop looks after customers. You cannot control the second step directly, but you have full control over the first — and if a listing does not match the search, it is not in the results at all.' },
      { type: 'h2', text: 'Start with the words shoppers actually type' },
      { type: 'p', text: 'Before writing anything, list the phrases a buyer would type to find your item. Try them in the Etsy search box and look at the suggestions that appear. Think like a buyer, not a maker: “editable birthday invitation template” is a search; “Rosie design no. 4” is not.' },
      { type: 'h2', text: 'Titles: clear first, keywords second' },
      { type: 'list', items: [
        'Put the most important description at the start of the title — what the item is, in the words buyers use.',
        'Keep it readable. Etsy’s own guidance is to focus titles on clarity and relevance, and move extra details to tags, attributes and the description.',
        'Write titles and tags in the language you chose for your shop.',
      ] },
      { type: 'h2', text: 'Tags: use all 13, and make them specific' },
      { type: 'list', items: [
        'Each listing can have up to 13 tags — use them all.',
        'Prefer multi-word phrases (“kids party invitation”) over single words.',
        'A word does not have to appear in both the title and the tags to match a search, so use tags to cover other ways people describe the item.',
        'Do not spend tags repeating your category or attributes; Etsy already treats those like tags.',
      ] },
      { type: 'h2', text: 'Categories and attributes do work for you' },
      { type: 'p', text: 'Choose the most specific category available. Then fill in every attribute that fits — colour, occasion, holiday, size and so on. Attributes are matched against searches in the same way as tags, so each one you skip is a search you may be missing.' },
      { type: 'h2', text: 'Descriptions and photos still matter' },
      { type: 'p', text: 'Etsy also reads your description when ranking, so open it with a plain sentence that says what the item is and who it is for. Your first photo becomes the thumbnail shoppers see in search results; make it the clearest picture of the item, because it decides whether anyone clicks.' },
      { type: 'h2', text: 'Look after the shop, not only the listing' },
      { type: 'p', text: 'Fast replies, accurate descriptions, on-time dispatch and good reviews all help how Etsy sees your shop. Paying for an Etsy subscription does not change your search ranking.' },
      { type: 'h2', text: 'A quick checklist for each listing' },
      { type: 'list', items: [
        'Title starts with what the item is, in buyer language.',
        'All 13 tags used, mostly multi-word, none copying the category or attributes.',
        'Most specific category chosen, every relevant attribute filled in.',
        'Description opens with a clear sentence about the item.',
        'First photo is the clearest image of the product.',
      ] },
      { type: 'p', text: 'None of this guarantees a ranking — nobody can promise that — but it makes sure your listing can be matched to the searches it deserves.' },
      { type: 'cta', text: 'Have a shop full of listings to rewrite? We can help with titles, tags and descriptions.', href: '/services/ai-seo', label: 'See our SEO service' },
    ],
  },
  {
    slug: 'shopify-product-page-seo-checklist',
    title: 'Shopify product page SEO: a practical checklist for store owners',
    description:
      'Where to edit page titles, meta descriptions, URLs and image alt text in Shopify, and how to write product pages that both shoppers and search engines understand.',
    datePublished: '2026-12-04',
    readMinutes: 5,
    topic: 'SEO',
    body: [
      { type: 'p', text: 'Most Shopify stores leave their product pages exactly as they were created: the product name as the page title, the first lines of the description as the search snippet, and empty image alt text. Fixing these few fields is one of the simplest SEO jobs a store owner can do — no apps or code needed.' },
      { type: 'h2', text: '1. Write the product title for people' },
      { type: 'p', text: 'Your product title becomes the default page title and URL. Name the product the way a shopper would search for it — “Editable Kids Birthday Invitation Template” rather than an internal code — and keep it short enough to read at a glance.' },
      { type: 'h2', text: '2. Edit the search engine listing' },
      { type: 'p', text: 'On each product page in your Shopify admin there is a search engine listing section where you can set the page title, meta description and URL handle. Shopify recommends a unique meta description for every page, written in plain, direct language. The meta description is the short text under your link in search results, so write it to earn the click: what the product is and why someone would choose it.' },
      { type: 'h2', text: '3. Add alt text to every image' },
      { type: 'p', text: 'Search engines cannot see images, so alt text describes them. In Shopify, open the product, click an image and add alt text. Keep it brief and descriptive — Shopify recommends 125 characters or fewer — and describe what is actually in the picture. Alt text also helps shoppers who use screen readers.' },
      { type: 'h2', text: '4. Make the description answer buying questions' },
      { type: 'list', items: [
        'What exactly does the buyer receive? For digital products, list file formats and sizes.',
        'Who is it for, and what is it used for?',
        'How is it delivered, and how quickly?',
        'Any limits — licence terms, what is not included, care instructions.',
      ] },
      { type: 'p', text: 'A description that answers these questions helps search engines understand the page and reduces the messages you receive before a sale.' },
      { type: 'h2', text: '5. Link related products and collections' },
      { type: 'p', text: 'Group products into clear collections and link between related items. It helps shoppers keep browsing and helps search engines find every product in your store.' },
      { type: 'h2', text: '6. Do not forget the homepage' },
      { type: 'p', text: 'Your homepage title and meta description are set separately, under Online Store > Preferences in the Shopify admin. Say plainly what your store sells.' },
      { type: 'h2', text: 'What to expect' },
      { type: 'p', text: 'Search engines take time to revisit pages, and no one can guarantee a ranking. What these changes do is make every product page clear, complete and easy to match to the right searches — the foundation everything else is built on.' },
      { type: 'cta', text: 'Want product titles, descriptions and alt text written for your whole catalogue?', href: '/services/ecommerce-ai', label: 'See ecommerce AI' },
    ],
  },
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
      { type: 'p', text: 'We publish starting points so you can plan before talking to us. A simple website chatbot that answers common questions from your FAQs and collects enquiries starts from $149 and typically takes three to five days. A custom AI agent starts from $699 and typically takes two to four weeks; it includes knowledge setup from your documents, tone and behaviour calibration, human approval gates, integration with your website or a tool, and testing with launch support. A combined website, AI agent and automation project starts from $1,299 and typically takes four to six weeks. Larger systems are quoted after a short discovery.' },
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
