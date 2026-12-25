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
    slug: 'ai-automation-for-ecommerce-stores',
    title: 'AI automation for ecommerce: 8 store tasks you can hand to AI, and 4 to keep',
    description:
      'Which Shopify and Etsy store tasks AI automation can take off your plate, which should stay with you, and how to start without breaking what already works.',
    datePublished: '2026-12-25',
    readMinutes: 6,
    topic: 'Automation',
    body: [
      { type: 'p', text: 'If you run a Shopify store or an Etsy shop on your own, you already know where the hours go. It is rarely the big decisions. It is the small, repeated jobs: answering the same delivery question for the tenth time, rewriting a product description, copying order details from one tool into another, checking which listings have stopped selling.' },
      { type: 'p', text: 'Those repeated jobs are exactly where AI automation earns its place. The aim is not to hand your business to a robot. It is to take the work that follows the same pattern every time and let software do the first draft or the first pass, while you keep the decisions.' },
      { type: 'p', text: 'We write this from our own experience selling digital products on Shopify and Etsy, and from building our own AI agent, Relay, which drafts social media posts for us. Here is how we would split the work.' },
      { type: 'h2', text: '8 store tasks AI can take on' },
      { type: 'list', items: [
        'First replies to common customer questions: shipping times, file downloads, sizes, returns and order status. A chatbot or AI assistant trained on your own policies can answer these in seconds, day or night. Our guide on AI agents vs chatbots explains which kind you need.',
        'Product description drafts: give the AI your product facts (materials, sizes, what is included, who it is for) and it writes a clear first draft in your tone. You still check every claim before it goes live.',
        'SEO titles, meta descriptions and alt text: these follow rules on length, keywords and clear description, and AI is good at producing several options quickly so you can pick the best one.',
        'Tagging and sorting orders: rules such as “tag every order over a certain value” or “flag orders going to a new country” can run automatically. Shopify Flow, Shopify’s own automation app, handles many of these without any AI at all, and AI helps with cases that need reading the order notes.',
        'Moving data between your tools: new order in the store, new row in a spreadsheet, new contact in your email list. Connecting tools so information moves on its own removes a lot of copy and paste, and a lot of small mistakes.',
        'Weekly sales summaries: instead of opening five reports, an automation collects your numbers and an AI writes a short plain-English summary of what sold, what slowed down and what changed.',
        'Social media drafts: an AI agent can turn a new product or blog post into draft captions and post ideas for Instagram, Facebook or Pinterest. This is what Relay does for us, and the drafts still wait for a person to approve them.',
        'Sorting your inbox: AI can label incoming messages as order questions, wholesale enquiries, complaints or spam, so you deal with the important ones first.',
      ] },
      { type: 'h2', text: '4 things to keep human' },
      { type: 'list', items: [
        'Refunds, discounts and exceptions: if an automation is allowed to promise money back or a special price, sooner or later it will make a promise you cannot keep. Let AI collect the details and hand the decision to you.',
        'Complaints and upset customers: a fast reply helps, but an unhappy customer needs to feel a real person is listening.',
        'Anything that changes prices or payments: price changes, payment settings and payouts should always need your approval.',
        'Your brand decisions: AI can suggest product names, offers and campaigns. Choosing which ones fit your shop is your job.',
      ] },
      { type: 'h2', text: 'How to start without breaking anything' },
      { type: 'list', items: [
        'Write down your repeated tasks for one week: what you did, how often, and how long it took. The tasks you repeat most are your best first automations.',
        'Pick one task, not ten. Start with something low-risk, such as drafting product descriptions or answering delivery questions.',
        'Keep a review step. For the first weeks, let the automation draft and you approve. Once you trust its output, decide where it may act on its own.',
        'Fix the gaps it shows you. When an AI assistant cannot answer a question, the answer is usually missing from your product pages or policies. Filling those gaps helps your customers and your search visibility too.',
        'Measure the time saved. If a task took two hours a week and now takes twenty minutes of checking, the automation is working.',
      ] },
      { type: 'h2', text: 'Do you need an agency?' },
      { type: 'p', text: 'Many of these automations can be built with off-the-shelf apps, and for a small shop that is often the right first step. An agency becomes useful when you want several tools to work together, when you need an assistant trained on your own products and policies, or when you simply do not have the hours to set it up and test it.' },
      { type: 'p', text: 'We build business automation and ecommerce AI systems for online stores, with a review step before anything goes live. Until 31 January 2027 we also build a short AI chatbot demo for free, so you can test it on your own store questions before you decide.' },
      { type: 'cta', text: 'See which store tasks we can automate for you, from first reply to weekly report.', href: '/services/business-automation', label: 'Explore business automation' },
    ],
  },
  {
    slug: 'how-to-choose-a-shopify-ai-agency',
    title: 'How to choose a Shopify AI agency: 10 questions to ask before you hire',
    description:
      'Hiring help to add AI to your Shopify store? Ask these 10 questions first to check ownership, data, approvals, costs and support before you sign anything.',
    datePublished: '2026-12-25',
    readMinutes: 6,
    topic: 'Hiring guide',
    body: [
      { type: 'p', text: 'Search for help adding AI to a Shopify store and you will find hundreds of options: apps, freelancers, marketplaces and agencies, all promising more sales and less work. Some are excellent. Some will leave you with a chatbot that gives wrong answers, a monthly bill you did not expect, or a system nobody can change once the project ends.' },
      { type: 'p', text: 'The best protection is to ask good questions before you hire. Here are the ten we would ask if we were the store owner, with notes on what a good answer sounds like.' },
      { type: 'h2', text: '1. What problem will this solve for my store?' },
      { type: 'p', text: 'A good agency starts with your problem, not its product. If the first call is all about features and none of it is about your customers, your products or your busiest tasks, be careful. You should leave the first conversation with a clear idea of which task the AI will take on and how you will know it is working.' },
      { type: 'h2', text: '2. Can I see it working before I commit?' },
      { type: 'p', text: 'A short demo trained on your own store information tells you far more than a sales video. Ask whether a demo or a small trial is possible, and what it would include.' },
      { type: 'h2', text: '3. What exactly will I receive?' },
      { type: 'p', text: 'Ask for a written list: the chatbot or agent itself, where it will appear, which questions it will handle, what training material it uses, and what documentation you get. Vague scopes lead to arguments later.' },
      { type: 'h2', text: '4. Who owns the work when the project ends?' },
      { type: 'p', text: 'You should own your content, your data and the deliverables you paid for. Ask what happens if you stop working with the agency. Can you keep the chatbot running? Can another developer take it over?' },
      { type: 'h2', text: '5. What can the AI do without my approval?' },
      { type: 'p', text: 'This is the most important question. An AI that answers delivery questions is low risk. An AI that can issue refunds, change prices or send discount codes is not. A good agency will suggest clear rules: which actions the AI can take, and which it must hand to you.' },
      { type: 'h2', text: '6. What happens when the AI does not know the answer?' },
      { type: 'p', text: 'Every assistant will meet questions it cannot answer. Ask how it hands over to a person, how you will be notified, and how the gaps get fixed. “It always knows the answer” is not a good reply.' },
      { type: 'h2', text: '7. How is my customer data handled?' },
      { type: 'p', text: 'Ask which tools and AI providers will process your customer messages and order details, where that data is stored, and who can see it. If you sell to customers in the UK or EU, data protection rules apply to you, so the agency should be able to explain this clearly.' },
      { type: 'h2', text: '8. What will it cost, including after launch?' },
      { type: 'p', text: 'The build price is only part of the cost. AI systems can also have monthly costs for hosting, apps and AI usage. Ask for both the one-off price and the expected ongoing costs. Our guide on what an AI chatbot costs explains what usually drives the price, and our pricing page shows our published starting prices.' },
      { type: 'h2', text: '9. Will I review it before it goes live?' },
      { type: 'p', text: 'You know your products and customers better than anyone. Ask whether you will test the system, request changes and approve it before customers see it. A launch without your sign-off is a warning sign.' },
      { type: 'h2', text: '10. Can you show real work?' },
      { type: 'p', text: 'Ask for real examples and be wary of results that cannot be checked. A newer agency may not have a long list of case studies, and that is fine if it is honest about it and can show working systems it has built. What is not fine is invented reviews or results.' },
      { type: 'h2', text: 'Red flags to watch for' },
      { type: 'list', items: [
        'Guaranteed sales numbers before anyone has looked at your store.',
        'No written scope or no clear list of deliverables.',
        'Pressure to sign a long contract before a demo or trial.',
        'No answer to “what happens if I leave?”',
        'An AI that is allowed to promise refunds, discounts or delivery dates without your rules.',
      ] },
      { type: 'h2', text: 'How we answer these questions' },
      { type: 'p', text: 'We would rather you ask these questions of us than hire anyone blindly. Every project we take on follows a six-stage process that includes a client review and approval stage, and nothing goes live until you have approved it. Your deliverables belong to you, the AI follows the rules you set, and we never invent clients, reviews or results.' },
      { type: 'p', text: 'Until 31 January 2027 we build a short AI chatbot demo for free, so you can test it on your own store before you decide anything.' },
      { type: 'cta', text: 'See what we build for Shopify and Etsy stores, and how each project is scoped.', href: '/services/ecommerce-ai', label: 'Explore ecommerce AI' },
    ],
  },
  {
    slug: 'set-up-ai-chatbot-shopify-store',
    title: 'How to set up an AI chatbot on your Shopify store: a step-by-step plan',
    description:
      'A practical plan for adding an AI chatbot to your Shopify store: what to prepare, how to train it on your policies, what rules to set and how to test it.',
    datePublished: '2026-12-25',
    readMinutes: 5,
    topic: 'Ecommerce AI',
    body: [
      { type: 'p', text: 'An AI chatbot can answer your customers’ questions at any hour, on every product page. Set up well, it saves you hours of repeated replies. Set up badly, it gives confident wrong answers that cost you sales and trust.' },
      { type: 'p', text: 'The difference is rarely the chatbot tool itself. It is the preparation and the rules around it. If you are still deciding whether your store needs one, start with our guide on whether your Shopify or Etsy store needs an AI chatbot. If you have decided, here is the plan we follow.' },
      { type: 'h2', text: 'Step 1: List the questions customers actually ask' },
      { type: 'p', text: 'Go through your last few months of customer emails, chat messages and contact form submissions. Write down every question, then group them. Most stores find the same handful repeat again and again: delivery times, shipping costs, returns, sizes, how digital downloads work, and “where is my order?”' },
      { type: 'p', text: 'This list becomes your chatbot’s job description. Anything that is not on it should go to a person.' },
      { type: 'h2', text: 'Step 2: Fix your source information first' },
      { type: 'p', text: 'A chatbot can only be as accurate as the information you give it. Before you train it, check:' },
      { type: 'list', items: [
        'Your store policies: Shopify keeps your refund, privacy, terms of service and shipping policies under Settings, then Policies. Make sure they are complete and up to date.',
        'Your product pages: sizes, materials, what is included, file formats for digital products. A page that answers buyer questions is also a page search engines understand.',
        'An FAQ page: turn the answers from step 1 into short, clear FAQ entries.',
      ] },
      { type: 'p', text: 'If an answer is not written down anywhere, the chatbot will either guess or say it does not know. Neither is what you want.' },
      { type: 'h2', text: 'Step 3: Choose the type of chatbot' },
      { type: 'list', items: [
        'A chat app from the Shopify App Store: many apps add AI chat to your store, and Shopify’s own free Inbox app lets you chat with customers. This is the quickest route for simple questions.',
        'A general chatbot platform connected to Shopify: more control over training and design, usually with a monthly fee.',
        'A custom AI assistant or agent: trained on your own content, built around your rules, and able to connect to other tools such as email or spreadsheets. This suits stores with many products, complex questions or several systems.',
      ] },
      { type: 'h2', text: 'Step 4: Set clear rules' },
      { type: 'p', text: 'Decide in writing what the chatbot may and may not do. A sensible starting point:' },
      { type: 'list', items: [
        'It may answer questions using your policies, product pages and FAQ, help customers find products, and explain how ordering and downloads work.',
        'It may not promise refunds, offer discounts, agree to custom orders or give delivery dates that are not in your policies.',
        'It must hand over to a person for complaints, payment problems, custom requests and anything it is not sure about, and tell the customer how and when they will hear back.',
      ] },
      { type: 'p', text: 'Also decide its tone. Read a few of your own best customer replies and use them as examples of how it should sound.' },
      { type: 'h2', text: 'Step 5: Connect order status carefully' },
      { type: 'p', text: '“Where is my order?” is one of the most common questions, and a chatbot connected to your store can look up an order. Make sure it asks for details only the customer would know, such as the order number together with the email address used at checkout, before sharing anything about an order.' },
      { type: 'h2', text: 'Step 6: Test it like a difficult customer' },
      { type: 'p', text: 'Before customers see it, try to break it. Ask your common questions in different words. Ask about a product you do not sell. Ask for a discount. Pretend to be angry. Ask the same question twice. Note every wrong, vague or risky answer and fix the source information or the rules, not just the single reply.' },
      { type: 'h2', text: 'Step 7: Launch, then review every week' },
      { type: 'p', text: 'After launch, read the chatbot’s conversations regularly, especially in the first month. Look for:' },
      { type: 'list', items: [
        'Questions it could not answer, which usually point to gaps in your pages or policies.',
        'Answers that were technically right but unhelpful.',
        'Moments where it should have handed over to you and did not.',
      ] },
      { type: 'p', text: 'Each review makes the chatbot better and often improves your product pages at the same time.' },
      { type: 'cta', text: 'Want help setting it up? We build a short, free AI chatbot demo for your Shopify store until 31 January 2027, so you can test it before you decide.', href: '/contact?services=ai-agents', label: 'Ask for your free demo' },
    ],
  },
  {
    slug: 'ai-chatbot-for-shopify-and-etsy-stores',
    title: 'Does your Shopify or Etsy store need an AI chatbot? What it can and cannot do',
    description:
      'A practical guide for Shopify and Etsy sellers: which shopper questions an AI chatbot can answer, where Etsy is different, and what to set up first.',
    datePublished: '2026-12-04',
    readMinutes: 6,
    topic: 'Ecommerce AI',
    body: [
      { type: 'p', text: 'We ran our own Shopify store, Digital Studio By Naeema, and our own Etsy shops, so we have answered the same shopper questions you do: Is this a digital download? Which file formats are included? Can I use it for my business? When will my order arrive? An AI chatbot can take many of these off your plate — but only if it is set up around your real products and policies.' },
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
      'Lessons from building and running Relay, the AI agent that posted for our own online store on Facebook, Instagram, Pinterest and YouTube Shorts.',
    datePublished: '2026-12-03',
    readMinutes: 6,
    topic: 'AI agents',
    body: [
      { type: 'p', text: 'Relay is a social media AI agent we built for our own business. It prepared posts, product images and short videos for our online store, Digital Studio By Naeema, and published them on a schedule to Facebook, Instagram, Pinterest and YouTube Shorts. We built it for ourselves first, so every lesson below comes from running it on a real store — not from a demo. (We closed that store in December 2026; Relay now prepares video drafts for our own AIAUTOMY accounts.)' },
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
