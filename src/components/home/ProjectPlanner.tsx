import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowUpRight, BarChart3, Check, Clapperboard, Cpu, Headphones, Layout, RotateCcw,
  ShoppingBag, Sparkles, TrendingUp, Zap, type LucideIcon,
} from 'lucide-react';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { CardVideo } from '../ui/CardVideo';
import { getServiceBySlug, serviceHref } from '../../data/services';
import { INDUSTRIES, PRICING_MODELS, TIMELINES, type PricingModel } from '../../data/site';

/**
 * Interactive project planner. Everything it shows comes from the real
 * service catalogue, industry examples and published pricing in src/data —
 * it never invents a price, timeline or result. The plan is handed to the
 * contact form (services + a written brief) for a human to follow up.
 */
type Goal = { id: string; label: string; icon: LucideIcon; services: string[] };

const GOALS: Goal[] = [
  { id: 'leads', label: 'Get more leads', icon: TrendingUp, services: ['lead-generation', 'web-3d-development', 'ai-seo'] },
  { id: 'support', label: 'Answer customers 24/7', icon: Headphones, services: ['ai-agents'] },
  { id: 'website', label: 'Launch a premium website', icon: Layout, services: ['web-3d-development'] },
  { id: 'automate', label: 'Automate repetitive work', icon: Zap, services: ['business-automation', 'ai-agents'] },
  { id: 'store', label: 'Grow an online store', icon: ShoppingBag, services: ['ecommerce-ai', 'ai-marketing'] },
  { id: 'content', label: 'Video & social content', icon: Clapperboard, services: ['ai-video', 'ai-marketing'] },
  { id: 'data', label: 'See my numbers clearly', icon: BarChart3, services: ['data-intelligence'] },
  { id: 'custom', label: 'Build a custom app or tool', icon: Cpu, services: ['custom-engineering'] },
];

const GROWTH_ONLY = new Set(['ai-marketing', 'ai-seo', 'ai-video', 'lead-generation']);

/** Picks the published engagement model that best matches the services, or null for a scoped quote. */
function startingPoint(services: string[]): PricingModel | null {
  const has = (s: string) => services.includes(s);
  const byId = (id: string) => PRICING_MODELS.find((m) => m.id === id) ?? null;
  if (has('custom-engineering')) return byId('enterprise');
  const web = has('web-3d-development');
  const ai = has('ai-agents') || has('business-automation');
  if (web && ai) return byId('advanced');
  if (ai) return byId('business');
  if (web) return byId('starter');
  if (services.length && services.every((s) => GROWTH_ONLY.has(s))) return byId('retainer');
  return null;
}

const chip = (on: boolean) =>
  `inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400/70 ${
    on
      ? 'border-orange-400/70 bg-orange-500/15 text-white shadow-[0_8px_24px_-12px_rgba(255,107,31,0.9)]'
      : 'border-white/10 bg-white/[0.03] text-[var(--color-ivory-dim)] hover:border-white/25 hover:text-white'
  }`;

const Step: React.FC<{ n: number; title: string; hint?: string; children: React.ReactNode }> = ({ n, title, hint, children }) => (
  <fieldset className="border-0 p-0">
    <legend className="mb-4 flex items-baseline gap-3">
      <span className="font-mono text-xs text-orange-300">0{n}</span>
      <span className="font-display text-xl text-[var(--color-ivory)]">{title}</span>
      {hint && <span className="text-xs text-[var(--color-ivory-dim)]">{hint}</span>}
    </legend>
    <div className="flex flex-wrap gap-2">{children}</div>
  </fieldset>
);

export const ProjectPlanner: React.FC = () => {
  const [goals, setGoals] = useState<string[]>([]);
  const [industry, setIndustry] = useState<string>('');
  const [timeline, setTimeline] = useState<string>('');

  const toggleGoal = (id: string) => setGoals((g) => (g.includes(id) ? g.filter((x) => x !== id) : [...g, id]));

  const plan = useMemo(() => {
    const counts = new Map<string, number>();
    const add = (s: string, w: number) => counts.set(s, (counts.get(s) ?? 0) + w);
    GOALS.filter((g) => goals.includes(g.id)).forEach((g) => g.services.forEach((s, i) => add(s, 3 - Math.min(i, 2))));
    const ind = INDUSTRIES.find((i) => i.slug === industry);
    if (ind && counts.size) ind.services.forEach((s) => counts.has(s) && add(s, 1));
    const services = [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([s]) => s).slice(0, 4);
    const model = startingPoint(services);
    const goalLabels = GOALS.filter((g) => goals.includes(g.id)).map((g) => g.label);
    const brief = [
      'Plan from the AIAUTOMY project planner.',
      goalLabels.length ? `Goals: ${goalLabels.join(', ')}.` : '',
      ind ? `Business: ${ind.name}.` : '',
      timeline ? `Timeline: ${timeline}.` : '',
      services.length ? `Suggested services: ${services.map((s) => getServiceBySlug(s)?.title ?? s).join(', ')}.` : '',
    ].filter(Boolean).join(' ');
    const href = `/contact?${new URLSearchParams({ ...(services.length ? { services: services.join(',') } : {}), brief }).toString()}`;
    return { services, model, ind, href, ready: services.length > 0 };
  }, [goals, industry, timeline]);

  const reset = () => { setGoals([]); setIndustry(''); setTimeline(''); };

  // Small screens: the plan sits below a long list of choices, so offer a
  // floating shortcut to it while the planner is on screen but the plan is not.
  const sectionRef = useRef<HTMLElement | null>(null);
  const resultRef = useRef<HTMLDivElement | null>(null);
  const [inSection, setInSection] = useState(false);
  const [resultVisible, setResultVisible] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return;
    const a = new IntersectionObserver(([e]) => setInSection(e.isIntersecting), { threshold: 0.05 });
    const b = new IntersectionObserver(([e]) => setResultVisible(e.isIntersecting), { threshold: 0.25 });
    if (sectionRef.current) a.observe(sectionRef.current);
    if (resultRef.current) b.observe(resultRef.current);
    return () => { a.disconnect(); b.disconnect(); };
  }, []);
  const showJump = plan.ready && inSection && !resultVisible;

  return (
    <section ref={sectionRef} id="planner" aria-labelledby="planner-title" className="relative py-24 md:py-32">
      <div className="container-x relative">
        <SectionHeading
          eyebrow="Project planner"
          title={<span id="planner-title">Plan your project <span className="serif-accent text-orange-400">in 30 seconds.</span></span>}
          intro="Pick what you want to achieve. We suggest the services that fit and show our published starting point — then send the plan to us in one click. No sign-up needed."
          className="mb-12"
        />
        <Reveal>
          <div className="relative overflow-hidden rounded-[32px] border border-white/[0.08] bg-gradient-to-br from-[var(--color-graphite)]/75 via-[var(--color-ink)]/85 to-[var(--color-midnight)]/75 p-3 md:p-4">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(255,107,31,0.16),transparent_65%)] animate-aurora" />
            <div className="relative grid gap-4 lg:grid-cols-12">
              {/* Video that explains the idea */}
              <div className="relative overflow-hidden rounded-[24px] ring-1 ring-white/10 h-60 sm:h-72 lg:h-auto lg:col-span-4">
                <CardVideo
                  src="/videos/planner-team.mp4"
                  poster="/videos/planner-team.webp"
                  label="A team mapping out a project with sticky notes on a glass board"
                  className="absolute inset-0 h-full w-full"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/15 bg-black/50 p-4 backdrop-blur-md">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-orange-300">How it works</p>
                  <ol className="mt-2 space-y-1.5 text-[13px] text-white/90">
                    {['Pick your goals', 'See services & starting price', 'Send the plan in one click'].map((t, i) => (
                      <li key={t} className="flex items-center gap-2.5">
                        <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full text-[10px] font-mono ${(i === 0 && goals.length) || (i > 0 && plan.ready) ? 'bg-orange-500 text-white' : 'bg-white/15 text-white/80'}`}>{i + 1}</span>
                        {t}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Questions and the live plan, in the same card */}
              <div className="lg:col-span-8 rounded-[24px] border border-white/[0.06] bg-[#0b0f18]/70 p-5 md:p-7">
                <div className="space-y-8">
                  <Step n={1} title="What do you want to achieve?" hint="Pick one or more">
                    {GOALS.map(({ id, label, icon: Icon }) => {
                      const on = goals.includes(id);
                      return (
                        <button key={id} type="button" aria-pressed={on} onClick={() => toggleGoal(id)} className={chip(on)}>
                          {on ? <Check className="h-4 w-4 text-orange-300" /> : <Icon className="h-4 w-4" />}
                          {label}
                        </button>
                      );
                    })}
                  </Step>
                  <Step n={2} title="What kind of business?" hint="Optional">
                    {INDUSTRIES.map((i) => (
                      <button key={i.slug} type="button" aria-pressed={industry === i.slug} onClick={() => setIndustry(industry === i.slug ? '' : i.slug)} className={chip(industry === i.slug)}>
                        {i.name}
                      </button>
                    ))}
                  </Step>
                  <Step n={3} title="When do you want to start?" hint="Optional">
                    {TIMELINES.map((t) => (
                      <button key={t} type="button" aria-pressed={timeline === t} onClick={() => setTimeline(timeline === t ? '' : t)} className={chip(timeline === t)}>
                        {t}
                      </button>
                    ))}
                  </Step>
                </div>

                <div ref={resultRef} id="planner-result" className="scroll-mt-24 mt-8 border-t border-white/[0.08] pt-7" aria-live="polite">
                  <div className="flex items-center justify-between gap-3">
                    <p className="eyebrow inline-flex items-center gap-2"><Sparkles className="h-3.5 w-3.5" /> Your plan</p>
                    {(goals.length > 0 || industry || timeline) && (
                      <button type="button" onClick={reset} className="inline-flex items-center gap-1.5 text-xs text-[var(--color-ivory-dim)] hover:text-white">
                        <RotateCcw className="h-3.5 w-3.5" /> Start over
                      </button>
                    )}
                  </div>
                  {!plan.ready ? (
                    <p className="mt-4 text-sm text-[var(--color-ivory-dim)]">Pick a goal above — your recommended services, our published starting point and ideas for your industry appear here instantly.</p>
                  ) : (
                    <div key={plan.services.join()} className="mt-5 grid gap-5 md:grid-cols-2 animate-[panel-in_0.5s_ease_both]">
                      <div>
                        <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-ivory-dim)]">Recommended services</p>
                        <ul className="mt-3 space-y-2">
                          {plan.services.map((s, i) => {
                            const svc = getServiceBySlug(s);
                            if (!svc) return null;
                            return (
                              <li key={s}>
                                <Link to={serviceHref(svc)} className="group flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 transition-colors hover:border-orange-400/50 hover:bg-white/[0.07]">
                                  <span className="flex items-center gap-3">
                                    <span className="font-mono text-[11px] text-orange-300">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="text-sm text-[var(--color-ivory)]">{svc.title}</span>
                                  </span>
                                  <ArrowUpRight className="h-4 w-4 text-[var(--color-ivory-dim)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-orange-300" />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                        {plan.ind && (
                          <div className="mt-5">
                            <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-ivory-dim)]">Ideas for {plan.ind.name}</p>
                            <ul className="mt-2 space-y-1.5">
                              {plan.ind.examples.slice(0, 3).map((e) => (
                                <li key={e} className="flex gap-2 text-sm text-[var(--color-ivory)]"><Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" />{e}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col rounded-2xl border border-orange-400/25 bg-gradient-to-b from-orange-500/[0.10] to-transparent p-5">
                        <p className="text-xs font-mono uppercase tracking-wider text-[var(--color-ivory-dim)]">Starting point</p>
                        {plan.model ? (
                          <>
                            <p className="mt-2 font-display text-4xl text-white">{plan.model.price}</p>
                            <p className="mt-1 text-sm text-[var(--color-ivory)]">{plan.model.name}</p>
                            <p className="mt-1 text-xs text-[var(--color-ivory-dim)]">{plan.model.priceNote}</p>
                          </>
                        ) : (
                          <p className="mt-2 font-display text-3xl text-white">Custom quote <span className="block text-sm font-sans text-[var(--color-ivory-dim)]">based on scope</span></p>
                        )}
                        <p className="mt-3 text-[11px] leading-relaxed text-[var(--color-ivory-dim)]">From our published pricing. Your final quote is confirmed after we understand your scope.</p>
                        <Link to={plan.href} className="btn-primary mt-auto w-full justify-center !py-3.5 mt-5">
                          Send this plan <ArrowRight className="h-4 w-4" />
                        </Link>
                        <p className="mt-2 text-center text-[11px] text-[var(--color-ivory-dim)]">Opens the contact form with your plan filled in. Nothing is sent until you submit it.</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <button
        type="button"
        onClick={() => resultRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
        className={`lg:hidden fixed bottom-5 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-[0_16px_40px_-10px_rgba(255,107,31,0.9)] transition-all duration-500 ${showJump ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-6 opacity-0'}`}
        tabIndex={showJump ? 0 : -1}
        aria-hidden={!showJump}
      >
        <Sparkles className="h-4 w-4" /> See your plan · {plan.services.length} {plan.services.length === 1 ? 'service' : 'services'}
      </button>
    </section>
  );
};
