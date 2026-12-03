import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Briefcase, CheckCircle2, Circle, Filter, Globe2, Headphones, Loader2, Play, RotateCcw, ShoppingBag, User, Workflow } from 'lucide-react';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { CardVideo } from '../ui/CardVideo';

/* --------------------------------------------------------------------------
   All demos below are client-side simulations with scripted or rule-based
   output. They never call an AI model and contain no keys or secrets.
   -------------------------------------------------------------------------- */

type Msg = { from: 'user' | 'agent' | 'system'; text: string };
type Script = { prompt: string; reply: string; system?: string };

const CHAT_DEMOS: Record<string, { intro: string; scripts: Script[] }> = {
  support: {
    intro: 'Hi! I can help with orders, delivery and returns. What do you need?',
    scripts: [
      { prompt: 'Where is my order #4821?', reply: 'Order #4821 shipped yesterday and is with the courier. Estimated delivery is 2–3 business days. Want me to send the tracking link to your email on file?' },
      { prompt: 'Can I change my delivery address?', reply: 'Yes — your order has not been dispatched yet, so the address can still be updated. I have prepared the change for a team member to confirm.', system: 'Change prepared · awaiting human approval' },
      { prompt: 'I want a refund.', reply: 'I am sorry about that. Refunds are handled by our team, so I have passed your request to a human agent with your order details. You will hear back by email.', system: 'Escalated to human · refund policy requires approval' },
    ],
  },
  business: {
    intro: 'Good morning. I have access to your approved CRM and inbox summaries. How can I help?',
    scripts: [
      { prompt: 'Summarise this week’s enquiries.', reply: '14 new enquiries this week: 6 website projects, 5 AI agent requests, 3 automation projects. 4 are marked high-intent based on budget and timeline. Two are waiting more than 24h for a reply.' },
      { prompt: 'Draft a reply to the oldest one.', reply: 'Draft ready: a short reply thanking them, confirming scope questions, and proposing a discovery call. It is saved as a draft — nothing has been sent.', system: 'Draft only · requires your review before sending' },
      { prompt: 'What should I prioritise today?', reply: '1) Reply to the two enquiries waiting over 24h. 2) Send the proposal due Thursday. 3) Review the automation test results flagged yesterday.' },
    ],
  },
  ecommerce: {
    intro: 'Tell me about a product and I will suggest listing improvements.',
    scripts: [
      { prompt: 'Improve my listing: “Mug, ceramic, blue”.', reply: 'Suggested title: “Handmade Blue Ceramic Coffee Mug — 12oz, Dishwasher Safe, Gift for Coffee Lovers”. Add capacity, care info and 2–3 lifestyle photos. Suggested tags: ceramic mug, blue mug, coffee gift, handmade mug.' },
      { prompt: 'How should I price it?', reply: 'I would compare 10–20 similar listings in your marketplace and position by quality and photography. I cannot see live competitor prices in this demo — in a real build, this step uses your connected data.' },
      { prompt: 'Write a short description.', reply: 'Start every morning with a mug made to be held. Glazed in deep ocean blue, this 12oz handmade ceramic mug is dishwasher safe and makes a thoughtful gift.' },
    ],
  },
  website: {
    intro: 'Hello! I am a website assistant. Ask me about services, process or getting started.',
    scripts: [
      { prompt: 'What does AIAUTOMY build?', reply: 'AI agents, premium and 3D websites, business automation, AI marketing and video, AI SEO, lead generation systems, ecommerce solutions, dashboards and custom software.' },
      { prompt: 'How does a project start?', reply: 'Every project starts with discovery: we learn your goals, then define scope and architecture before design and engineering. You review and approve before anything launches.' },
      { prompt: 'How much does a website cost?', reply: 'Business websites start from $1,800 and custom AI agents from $2,400. Larger or bespoke projects are quoted based on scope — the inquiry form is the fastest way to get an estimate.' },
    ],
  },
};

/** Real-world scene beside each chat demo (Mixkit Stock Video Free License). */
const DEMO_VIDEO: Record<string, { src: string; poster: string; label: string; caption: string }> = {
  support: { src: '/videos/demo-support.mp4', poster: '/videos/demo-support.webp', label: 'A support agent with a headset answering a customer', caption: 'Your team stays in the loop' },
  assistant: { src: '/videos/demo-assistant.mp4', poster: '/videos/demo-assistant.webp', label: 'Two colleagues reviewing work together on a laptop', caption: 'Drafts for people to approve' },
  ecommerce: { src: '/videos/demo-ecommerce.mp4', poster: '/videos/demo-ecommerce.webp', label: 'A shopper browsing deals in an online store on a phone', caption: 'Listings shoppers act on' },
  website: { src: '/videos/demo-website.mp4', poster: '/videos/demo-website.webp', label: 'Someone working on a website on a laptop', caption: 'Answers from your own site' },
};

const ChatDemo: React.FC<{ id: string }> = ({ id }) => {
  const demo = CHAT_DEMOS[id];
  const [messages, setMessages] = useState<Msg[]>([{ from: 'agent', text: demo.intro }]);
  const [typing, setTyping] = useState(false);
  const [used, setUsed] = useState<number[]>([]);
  const logRef = useRef<HTMLDivElement | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    setMessages([{ from: 'agent', text: demo.intro }]);
    setUsed([]);
    setTyping(false);
    return () => timers.current.forEach(clearTimeout);
  }, [id, demo.intro]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, typing]);

  // Play the first two questions by itself once the demo is on screen, so the
  // panel is never empty. Stops as soon as the visitor clicks a question.
  const rootRef = useRef<HTMLDivElement | null>(null);
  const interacted = useRef(false);
  const autoStep = useRef(0);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined' || !rootRef.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.4 });
    io.observe(rootRef.current);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen || typing || interacted.current || autoStep.current >= Math.min(2, demo.scripts.length)) return;
    const t = window.setTimeout(() => {
      if (interacted.current) return;
      const i = autoStep.current++;
      ask(i);
    }, autoStep.current === 0 ? 700 : 1800);
    timers.current.push(t);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seen, typing, messages.length]);

  const ask = (i: number) => {
    const s = demo.scripts[i];
    setUsed((u) => [...u, i]);
    setMessages((m) => [...m, { from: 'user', text: s.prompt }]);
    setTyping(true);
    timers.current.push(
      window.setTimeout(() => {
        setTyping(false);
        setMessages((m) => [...m, { from: 'agent', text: s.reply }, ...(s.system ? [{ from: 'system' as const, text: s.system }] : [])]);
      }, 900 + Math.min(s.reply.length * 6, 900))
    );
  };

  const clip = DEMO_VIDEO[id];
  return (
    <div ref={rootRef} className="grid h-full gap-5 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.6fr)]">
      {clip && (
        <div className="relative hidden md:block min-h-[340px] lg:min-h-0 overflow-hidden rounded-2xl ring-1 ring-white/10">
          <CardVideo key={id} src={clip.src} poster={clip.poster} label={clip.label} className="absolute inset-0 h-full w-full" />
          <span className="absolute inset-x-3 bottom-3 rounded-xl border border-white/15 bg-black/45 px-3 py-2 text-[12px] leading-snug text-white/90 backdrop-blur-md">
            <span className="mr-1.5 text-orange-300">✦</span>{clip.caption}
          </span>
        </div>
      )}
    <div className="flex min-h-0 flex-col">
      <div ref={logRef} className="flex-1 min-h-[300px] max-h-[380px] lg:max-h-none overflow-y-auto space-y-3 pr-1" aria-live="polite">
        {messages.map((m, i) =>
          m.from === 'system' ? (
            <p key={i} className="text-center text-[11px] font-mono text-amber-200/90 bg-amber-500/10 border border-amber-400/20 rounded-full px-3 py-1.5 mx-auto w-fit">{m.text}</p>
          ) : (
            <div key={i} className={`flex gap-2.5 ${m.from === 'user' ? 'justify-end' : ''}`}>
              {m.from === 'agent' && <span className="grid place-items-center h-7 w-7 shrink-0 rounded-full bg-orange-500/15 text-orange-300"><Bot className="w-3.5 h-3.5" /></span>}
              <p className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${m.from === 'user' ? 'bg-orange-500 text-[#0b0d12] rounded-br-md' : 'bg-white/[0.05] border border-white/[0.06] text-[var(--color-ivory)] rounded-bl-md'}`}>{m.text}</p>
              {m.from === 'user' && <span className="grid place-items-center h-7 w-7 shrink-0 rounded-full bg-white/10 text-[var(--color-ivory-dim)]"><User className="w-3.5 h-3.5" /></span>}
            </div>
          )
        )}
        {typing && (
          <div className="flex gap-2.5 items-center text-[var(--color-ivory-dim)] text-xs">
            <span className="grid place-items-center h-7 w-7 rounded-full bg-orange-500/15 text-orange-300"><Bot className="w-3.5 h-3.5" /></span>
            <span className="flex gap-1"><span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce" /><span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce [animation-delay:120ms]" /><span className="h-1.5 w-1.5 rounded-full bg-current animate-bounce [animation-delay:240ms]" /></span>
          </div>
        )}
      </div>
      <div className="mt-4 pt-4 border-t border-white/[0.06]">
        <p className="text-[11px] font-mono uppercase tracking-wider text-[var(--color-ivory-dim)] mb-2">Try asking</p>
        <div className="flex flex-wrap gap-2">
          {demo.scripts.map((s, i) => (
            <button key={s.prompt} type="button" disabled={typing || used.includes(i)} onClick={() => { interacted.current = true; ask(i); }} className="rounded-full border border-white/12 px-3.5 py-2 text-xs text-[var(--color-ivory)] hover:border-orange-400/50 hover:bg-orange-500/5 disabled:opacity-40 disabled:cursor-not-allowed transition">
              {s.prompt}
            </button>
          ))}
          {used.length > 0 && (
            <button type="button" onClick={() => { interacted.current = true; timers.current.forEach(clearTimeout); setMessages([{ from: 'agent', text: demo.intro }]); setUsed([]); setTyping(false); }} className="rounded-full px-3 py-2 text-xs text-[var(--color-ivory-dim)] hover:text-white inline-flex items-center gap-1">
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>
      </div>
    </div>
    </div>
  );
};

/* Rule-based lead qualification — demonstrates transparent scoring logic. */
const LeadDemo: React.FC = () => {
  const [need, setNeed] = useState('AI agent');
  const [budget, setBudget] = useState('$2,500 – $5,000');
  const [timeline, setTimeline] = useState('Within 1 month');
  const [role, setRole] = useState('Owner / founder');
  const [result, setResult] = useState<null | { score: number; tier: string; route: string; reasons: string[] }>(null);

  const qualify = (e: React.FormEvent) => {
    e.preventDefault();
    const reasons: string[] = [];
    let score = 20;
    const b: Record<string, number> = { 'Under $1,000': 5, '$1,000 – $2,500': 15, '$2,500 – $5,000': 25, '$5,000+': 35 };
    score += b[budget] ?? 0;
    reasons.push(`Budget ${budget} → +${b[budget] ?? 0}`);
    const t: Record<string, number> = { 'As soon as possible': 20, 'Within 1 month': 20, '1 – 3 months': 12, 'Just exploring': 2 };
    score += t[timeline] ?? 0;
    reasons.push(`Timeline “${timeline}” → +${t[timeline] ?? 0}`);
    const r: Record<string, number> = { 'Owner / founder': 20, 'Manager': 12, 'Researching for someone else': 4 };
    score += r[role] ?? 0;
    reasons.push(`Decision role “${role}” → +${r[role] ?? 0}`);
    score = Math.min(score, 100);
    const tier = score >= 75 ? 'High intent' : score >= 50 ? 'Qualified' : 'Nurture';
    const route = score >= 75 ? `Book discovery call · assign ${need} specialist` : score >= 50 ? 'Send scoping questionnaire · follow up in 2 days' : 'Add to newsletter · share resources';
    setResult({ score, tier, route, reasons });
  };

  const sel = (label: string, value: string, set: (v: string) => void, opts: string[]) => (
    <label className="block">
      <span className="block text-xs text-[var(--color-ivory-dim)] mb-1.5">{label}</span>
      <select className="field !py-2.5 !text-sm" value={value} onChange={(e) => { set(e.target.value); setResult(null); }}>
        {opts.map((o) => <option key={o}>{o}</option>)}
      </select>
    </label>
  );

  return (
    <div className="grid md:grid-cols-2 gap-6">
      <form onSubmit={qualify} className="space-y-3">
        {sel('What do they need?', need, setNeed, ['AI agent', 'Website', 'Automation', 'Ecommerce growth'])}
        {sel('Budget', budget, setBudget, ['Under $1,000', '$1,000 – $2,500', '$2,500 – $5,000', '$5,000+'])}
        {sel('Timeline', timeline, setTimeline, ['As soon as possible', 'Within 1 month', '1 – 3 months', 'Just exploring'])}
        {sel('Role', role, setRole, ['Owner / founder', 'Manager', 'Researching for someone else'])}
        <button type="submit" className="btn-primary w-full !py-3 mt-2">Qualify lead</button>
      </form>
      <div className="rounded-2xl border border-white/[0.06] bg-black/20 p-5 min-h-[260px]" aria-live="polite">
        {!result ? (
          <div className="h-full grid place-items-center text-center text-sm text-[var(--color-ivory-dim)]">
            <div><Filter className="w-6 h-6 mx-auto mb-3 text-orange-300" />Set the details and run qualification to see the score, reasoning and routing.</div>
          </div>
        ) : (
          <div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs font-mono text-[var(--color-ivory-dim)] uppercase">Lead score</p>
                <p className="font-display text-5xl text-[var(--color-ivory)]">{result.score}<span className="text-lg text-[var(--color-ivory-dim)]">/100</span></p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${result.score >= 75 ? 'bg-orange-500 text-[#0b0d12]' : result.score >= 50 ? 'bg-blue-500/20 text-blue-200' : 'bg-white/10 text-[var(--color-ivory-dim)]'}`}>{result.tier}</span>
            </div>
            <div className="mt-4 h-1.5 rounded-full bg-white/10 overflow-hidden"><div className="h-full bg-orange-500 transition-all duration-700" style={{ width: `${result.score}%` }} /></div>
            <p className="mt-5 text-xs font-mono uppercase text-[var(--color-ivory-dim)]">Why</p>
            <ul className="mt-2 space-y-1 text-sm text-[var(--color-ivory)]">{result.reasons.map((r) => <li key={r}>· {r}</li>)}</ul>
            <p className="mt-4 text-xs font-mono uppercase text-[var(--color-ivory-dim)]">Suggested next step</p>
            <p className="mt-1 text-sm text-orange-200">{result.route}</p>
          </div>
        )}
      </div>
    </div>
  );
};

/* Workflow runner — animates a realistic automation pipeline step by step. */
const STEPS = [
  { title: 'New enquiry received', detail: 'Website form submission captured' },
  { title: 'AI classification', detail: 'Service: Website · Intent: high · Language: English' },
  { title: 'CRM record created', detail: 'Contact + deal created with source and notes' },
  { title: 'Owner assigned', detail: 'Routed to web project lead' },
  { title: 'Reply drafted', detail: 'Personalised draft waiting for human approval' },
  { title: 'Follow-up scheduled', detail: 'Reminder set for 48 hours if no response' },
];

const WorkflowDemo: React.FC = () => {
  const [step, setStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const run = () => {
    setRunning(true);
    setStep(0);
    let i = 0;
    const next = () => {
      i += 1;
      if (i < STEPS.length) {
        setStep(i);
        timer.current = window.setTimeout(next, 850);
      } else {
        setStep(STEPS.length);
        setRunning(false);
      }
    };
    timer.current = window.setTimeout(next, 850);
  };

  return (
    <div>
      <ol className="relative space-y-3">
        {STEPS.map((s, i) => {
          const done = step > i;
          const current = step === i;
          return (
            <li key={s.title} className={`flex items-start gap-4 rounded-2xl border px-4 py-3 transition-all duration-500 ${done ? 'border-orange-400/30 bg-orange-500/[0.06]' : current ? 'border-blue-400/30 bg-blue-500/[0.06]' : 'border-white/[0.06] bg-white/[0.015]'}`}>
              <span className="mt-0.5">
                {done ? <CheckCircle2 className="w-5 h-5 text-orange-400" /> : current ? <Loader2 className="w-5 h-5 text-blue-300 animate-spin" /> : <Circle className="w-5 h-5 text-white/20" />}
              </span>
              <span>
                <span className="block text-sm font-semibold text-[var(--color-ivory)]">{s.title}</span>
                <span className="block text-xs text-[var(--color-ivory-dim)] font-mono mt-0.5">{s.detail}</span>
              </span>
              {i === 4 && done && <span className="ml-auto text-[10px] font-mono rounded-full bg-amber-500/15 text-amber-200 px-2 py-1 border border-amber-400/20 whitespace-nowrap">Needs approval</span>}
            </li>
          );
        })}
      </ol>
      <div className="mt-5 flex items-center gap-3">
        <button type="button" onClick={run} disabled={running} className="btn-primary !py-3 disabled:opacity-60">
          <Play className="w-4 h-4" /> {step >= STEPS.length ? 'Run again' : 'Run workflow'}
        </button>
        {step >= STEPS.length && <p className="text-sm text-[var(--color-ivory-dim)]" role="status">Completed in 6 steps · 1 waiting for human approval</p>}
      </div>
    </div>
  );
};

const DEMOS = [
  { id: 'support', label: 'Customer support', icon: Headphones, blurb: 'Answers common questions and escalates sensitive requests to people.' },
  { id: 'business', label: 'Business assistant', icon: Briefcase, blurb: 'Summarises, drafts and prioritises — never sends without approval.' },
  { id: 'lead', label: 'Lead qualification', icon: Filter, blurb: 'Transparent scoring and routing logic you can read and adjust.' },
  { id: 'ecommerce', label: 'Ecommerce advisor', icon: ShoppingBag, blurb: 'Listing titles, descriptions and tags for online sellers.' },
  { id: 'workflow', label: 'Workflow automation', icon: Workflow, blurb: 'An enquiry moving through capture, AI, CRM and follow-up.' },
  { id: 'website', label: 'Website assistant', icon: Globe2, blurb: 'A site guide that answers questions about your services.' },
];

export const AiDemoSection: React.FC = () => {
  const [active, setActive] = useState('support');
  const current = DEMOS.find((d) => d.id === active)!;

  return (
    <section id="ai-demos" aria-labelledby="demos-title" className="relative py-24 md:py-32 overflow-hidden">
      <div aria-hidden className="absolute right-[-15%] top-1/3 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(61,123,255,0.12),transparent_65%)]" />
      <div className="container-x relative">
        <SectionHeading
          eyebrow="AI experience lab"
          title={<span id="demos-title">See what an AI system <span className="serif-accent text-orange-400">actually does.</span></span>}
          intro="Interactive simulations of systems we build. Each one shows the behaviour, guardrails and human checkpoints you would get in a real deployment."
          className="mb-12"
        />

        <div className="grid lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-4">
            <div role="tablist" aria-label="AI demos" className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {DEMOS.map(({ id, label, icon: Icon, blurb }) => {
                const on = id === active;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={on}
                    aria-controls="demo-panel"
                    id={`demo-tab-${id}`}
                    onClick={() => setActive(id)}
                    className={`text-left rounded-2xl border p-4 transition-all ${on ? 'border-orange-400/40 bg-orange-500/[0.08]' : 'border-white/[0.06] bg-white/[0.015] hover:border-white/15'}`}
                  >
                    <span className="flex items-center gap-3">
                      <span className={`grid place-items-center h-9 w-9 rounded-xl ${on ? 'bg-orange-500 text-[#0b0d12]' : 'bg-white/[0.05] text-[var(--color-ivory-dim)]'}`}><Icon className="w-4 h-4" /></span>
                      <span className="text-sm font-semibold text-[var(--color-ivory)]">{label}</span>
                    </span>
                    <span className="hidden lg:block mt-2 text-xs text-[var(--color-ivory-dim)] leading-relaxed">{blurb}</span>
                  </button>
                );
              })}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-8" delay={80}>
            <div id="demo-panel" role="tabpanel" aria-labelledby={`demo-tab-${active}`} className="flex flex-col rounded-[28px] surface p-5 md:p-7 lg:h-full">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-white/[0.06]">
                <div className="flex items-center gap-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-500" />
                  <p className="font-semibold text-[var(--color-ivory)]">{current.label}</p>
                </div>
                <span className="text-[10.5px] font-mono uppercase tracking-wider rounded-full border border-white/15 px-3 py-1 text-[var(--color-ivory-dim)]">
                  Demo simulation · not a live AI model
                </span>
              </div>
              <div className="min-h-0 flex-1">
                {active === 'lead' ? <LeadDemo /> : active === 'workflow' ? <WorkflowDemo /> : <ChatDemo key={active} id={active} />}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 text-sm text-[var(--color-ivory-dim)] text-center">
          Want to talk to a real AI assistant? Our live website assistant is available from the chat button in the corner — or <Link to="/ai-agents" className="text-orange-300 hover:text-orange-200 underline underline-offset-4">explore AI agents</Link>.
        </Reveal>
      </div>
    </section>
  );
};
