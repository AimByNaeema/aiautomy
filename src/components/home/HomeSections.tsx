import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock3, Code2, Eye, Gauge, Globe2, KeyRound, Layers, LifeBuoy, Minus, Plus, ShieldCheck, Smartphone, Sparkles, UserCheck } from 'lucide-react';
import { SERVICES, getServiceBySlug, serviceHref } from '../../data/services';
import { INDUSTRIES, PRICING_MODELS, SITE } from '../../data/site';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { CardVideo } from '../ui/CardVideo';
import { useCanRun3D } from '../../hooks/useCanRun3D';

const NetworkGlobe = lazy(() => import('../three/NetworkGlobe'));

/* ------------------------------------------------------------------ */
export const DisciplineStrip: React.FC = () => {
  const items = SERVICES.map((s) => s.shortTitle);
  return (
    <div className="relative border-y border-white/[0.06] py-5 overflow-hidden" aria-label="Disciplines">
      <div className="flex w-max animate-marquee">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-8 px-4 font-display text-xl md:text-2xl text-[var(--color-ivory)]/70 whitespace-nowrap" aria-hidden={i >= items.length}>
            {t}
            <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
          </span>
        ))}
      </div>
    </div>
  );
};

/* ------------------------------------------------------------------ */
export const IndustriesSection: React.FC<{ full?: boolean }> = ({ full = false }) => {
  const [active, setActive] = useState(INDUSTRIES[0].slug);
  const current = INDUSTRIES.find((i) => i.slug === active)!;
  return (
    <section id="industries" aria-labelledby="industries-title" className="py-24 md:py-32 border-t border-white/[0.06]">
      <div className="container-x">
        <SectionHeading
          eyebrow="Industries we serve"
          title={<span id="industries-title">Built around how <span className="serif-accent text-orange-400">your industry</span> works.</span>}
          intro="Examples of AI and digital solutions we can design for each sector. These are solution concepts — every engagement is scoped to your business."
          className="mb-12"
        />
        <div className="grid lg:grid-cols-12 gap-6">
          <Reveal className="lg:col-span-5">
            <ul className="divide-y divide-white/[0.06] border-y border-white/[0.06]">
              {INDUSTRIES.map((ind, i) => {
                const on = ind.slug === active;
                return (
                  <li key={ind.slug}>
                    <button
                      type="button"
                      onClick={() => setActive(ind.slug)}
                      onMouseEnter={() => setActive(ind.slug)}
                      aria-pressed={on}
                      className={`w-full flex items-center justify-between py-4 text-left transition-colors ${on ? 'text-white' : 'text-[var(--color-ivory-dim)] hover:text-white'}`}
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="font-mono text-[11px] text-orange-300/80">{String(i + 1).padStart(2, '0')}</span>
                        <span className="font-display text-xl md:text-2xl">{ind.name}</span>
                      </span>
                      <ArrowRight className={`w-4 h-4 transition-all ${on ? 'text-orange-400 translate-x-0 opacity-100' : '-translate-x-2 opacity-0'}`} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="lg:sticky lg:top-28 rounded-[28px] surface p-7 md:p-10 overflow-hidden relative" aria-live="polite">
              <div className="relative -mx-7 -mt-7 md:-mx-10 md:-mt-10 mb-8 aspect-[16/7] overflow-hidden">
                <CardVideo
                  src="/videos/industries-montage.mp4"
                  poster="/videos/industries-montage.webp"
                  label="Montage of businesses we design for: a clothing store, a property viewing, a busy restaurant, a clinic, a classroom, a contract signing and a grocery shop"
                  className="absolute inset-0 h-full w-full"
                />
                <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-black/45 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white/90 backdrop-blur-md">11 industries · one studio</span>
              </div>
              <p className="eyebrow mb-4">Solution examples</p>
              <h3 className="font-display text-3xl md:text-4xl text-[var(--color-ivory)]">{current.name}</h3>
              <p className="mt-3 text-lg text-[var(--color-ivory-dim)]">{current.summary}</p>
              <ul className="mt-8 grid sm:grid-cols-2 gap-3">
                {current.examples.map((ex) => (
                  <li key={ex} className="flex items-start gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] p-4 text-sm text-[var(--color-ivory)]">
                    <Sparkles className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />
                    {ex}
                  </li>
                ))}
              </ul>
              <p className="mt-8 text-xs font-mono uppercase tracking-wider text-[var(--color-ivory-dim)] mb-3">Relevant services</p>
              <div className="flex flex-wrap gap-2">
                {current.services.map((slug) => {
                  const s = getServiceBySlug(slug);
                  return s ? <Link key={slug} to={serviceHref(s)} className="chip hover:text-white hover:border-white/25">{s.title} <ArrowUpRight className="w-3 h-3" /></Link> : null;
                })}
              </div>
              {!full && (
                <Link to="/industries" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 hover:text-orange-200">
                  View all industries <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
export const PROCESS = [
  { n: '01', title: 'Discover', text: 'Understand your business, goals, audience and challenges.' },
  { n: '02', title: 'Strategize', text: 'Define the solution, scope, technical architecture and plan.' },
  { n: '03', title: 'Design', text: 'Create the visual direction, experience and prototypes.' },
  { n: '04', title: 'Engineer', text: 'Develop, integrate, test and optimise the solution.' },
  { n: '05', title: 'Review', text: 'Client review, revisions, testing and approval.' },
  { n: '06', title: 'Launch & Evolve', text: 'Deploy, monitor, support and continuously improve.' },
];

export const ProcessSection: React.FC<{ headingAs?: 'h1' | 'h2' }> = ({ headingAs = 'h2' }) => (
  <section id="process" aria-labelledby="process-title" className="relative py-24 md:py-32 border-t border-white/[0.06] overflow-hidden">
    <div className="container-x">
      <div className="grid lg:grid-cols-12 gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <SectionHeading
              as={headingAs}
              eyebrow="How we work"
              title={<span id="process-title">A clear path from idea to <span className="serif-accent text-orange-400">launch.</span></span>}
              intro="Six stages, each with a clear output. Nothing goes live until you have reviewed and approved it."
            />
            <Reveal className="mt-8">
              <Link to="/contact" className="btn-primary">Start with discovery <ArrowRight className="w-4 h-4" /></Link>
            </Reveal>
          </div>
        </div>
        <ol className="lg:col-span-8 relative">
          <span aria-hidden className="absolute left-[27px] md:left-[31px] top-4 bottom-4 w-px bg-gradient-to-b from-orange-500/70 via-white/10 to-blue-500/40" />
          {PROCESS.map((p, i) => (
            <Reveal as="li" key={p.n} delay={i * 60} className="relative pl-20 md:pl-24 pb-10 last:pb-0">
              <span className={`absolute left-0 top-0 grid place-items-center h-14 w-14 md:h-16 md:w-16 rounded-2xl font-mono text-sm border ${i === 4 ? 'bg-orange-500 text-[#0b0d12] border-orange-400' : 'bg-[var(--color-graphite)] text-orange-300 border-white/10'}`}>
                {p.n}
              </span>
              <div className="rounded-[24px] surface p-6 md:p-7 transition-colors hover:border-white/15">
                <h3 className="font-display text-2xl md:text-3xl text-[var(--color-ivory)]">{p.title}</h3>
                <p className="mt-2 text-[var(--color-ivory-dim)] leading-relaxed">{p.text}</p>
                {i === 4 && <p className="mt-4 inline-flex items-center gap-2 text-xs font-mono text-orange-200"><UserCheck className="w-4 h-4" /> Mandatory client sign-off before launch</p>}
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
const WHY = [
  { icon: Layers, title: 'Tailored to your business', text: 'Every solution is scoped around your goals, customers and existing tools — not a template.' },
  { icon: UserCheck, title: 'AI with human oversight', text: 'Approval gates on sensitive actions and clear boundaries on what each AI system can do.' },
  { icon: ShieldCheck, title: 'Secure architecture', text: 'Server-side keys, role-based access and careful handling of your data.' },
  { icon: Eye, title: 'Transparent process', text: 'Defined stages, regular check-ins and sign-off before launch. No black boxes.' },
  { icon: Code2, title: 'Modern technology', text: 'React, TypeScript, Node.js, PostgreSQL, real-time 3D and leading AI models.' },
  { icon: Gauge, title: 'Performance-focused', text: 'Fast loading, efficient assets and Core Web Vitals treated as requirements.' },
  { icon: Smartphone, title: 'Responsive by design', text: 'Layouts, interactions and 3D adapted for every screen — not just shrunk.' },
  { icon: Globe2, title: 'Scalable systems', text: 'Architecture that grows with your traffic, team and ambitions.' },
  { icon: KeyRound, title: 'You own your deliverables', text: 'Agreed code, content and assets are yours once the project is complete.' },
  { icon: LifeBuoy, title: 'Ongoing support options', text: 'Maintenance, improvements and retainers available after launch.' },
];

export const WhySection: React.FC = () => (
  <section id="why" aria-labelledby="why-title" className="py-24 md:py-32 border-t border-white/[0.06]">
    <div className="container-x">
      <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
        <div className="lg:col-span-7">
          <SectionHeading eyebrow="Why AIAUTOMY" title={<span id="why-title">Ambitious technology. <span className="serif-accent text-orange-400">Grounded delivery.</span></span>} />
        </div>
        <Reveal className="lg:col-span-5 text-[var(--color-ivory-dim)] leading-relaxed">
          We work remotely with businesses across time zones, communicate clearly in plain English, and treat reliability and honesty as part of the product.
        </Reveal>
      </div>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-white/[0.06]">
        {WHY.map(({ icon: Icon, title, text }, i) => (
          <Reveal as="li" key={title} delay={(i % 5) * 50} className="border-r border-b border-white/[0.06] p-6 md:p-7 group hover:bg-white/[0.02] transition-colors">
            <Icon className="w-5 h-5 text-orange-400 mb-6 transition-transform group-hover:-translate-y-0.5" />
            <h3 className="font-semibold text-[var(--color-ivory)]">{title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-ivory-dim)]">{text}</p>
          </Reveal>
        ))}
      </ul>
    </div>
  </section>
);

/* ------------------------------------------------------------------ */
export const PricingModels: React.FC<{ headingAs?: 'h1' | 'h2'; compact?: boolean }> = ({ headingAs = 'h2', compact = false }) => {
  const models = compact ? PRICING_MODELS.slice(0, 4) : PRICING_MODELS;
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="py-24 md:py-32 border-t border-white/[0.06]">
      <div className="container-x">
        <SectionHeading
          as={headingAs}
          eyebrow="Pricing & engagement"
          align="center"
          title={<span id="pricing-title">Clear starting points. <span className="serif-accent text-orange-400">Honest scoping.</span></span>}
          intro="Published figures are starting points for typical projects. Everything else is quoted after we understand your scope — no surprises."
          className="mb-14"
        />
        <div className={`grid md:grid-cols-2 ${compact ? 'lg:grid-cols-4' : 'lg:grid-cols-3'} gap-4`}>
          {models.map((m, i) => (
            <Reveal key={m.id} delay={(i % 3) * 70} className="h-full">
              <div className={`relative h-full flex flex-col rounded-[28px] p-7 ${m.featured ? 'glow-border bg-gradient-to-b from-orange-500/[0.14] to-[var(--color-graphite)]/60 border border-orange-400/35' : 'surface transition-colors duration-300 hover:border-white/20'}`}>
                <div className="flex items-center justify-between">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-orange-300">{m.label}</p>
                  {m.featured && <span className="rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-bold text-[#0b0d12] uppercase">Popular</span>}
                </div>
                <h3 className="mt-4 font-display text-2xl text-[var(--color-ivory)]">{m.name}</h3>
                <p className="mt-5 font-display text-4xl text-[var(--color-ivory)]">{m.price}</p>
                <p className="mt-1 text-xs text-[var(--color-ivory-dim)] flex items-center gap-1.5"><Clock3 className="w-3.5 h-3.5" />{m.priceNote}</p>
                <p className="mt-5 text-sm text-[var(--color-ivory-dim)] leading-relaxed">{m.description}</p>
                <ul className="mt-6 space-y-2.5 mb-8">
                  {m.includes.map((inc) => (
                    <li key={inc} className="flex gap-2.5 text-sm text-[var(--color-ivory)]"><Check className="w-4 h-4 mt-0.5 text-orange-400 shrink-0" />{inc}</li>
                  ))}
                </ul>
                <Link to={`/contact${m.service ? `?services=${m.service}` : ''}`} className={`mt-auto ${m.featured ? 'btn-primary' : 'btn-ghost'} !py-3 w-full`}>
                  {m.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-10 text-center text-sm text-[var(--color-ivory-dim)]">
          {compact ? (
            <Link to="/pricing" className="text-orange-300 hover:text-orange-200 underline underline-offset-4">See all engagement models, retainers and maintenance</Link>
          ) : (
            <>Prices in USD. Final quotes depend on scope, integrations and timeline. <Link to="/contact" className="text-orange-300 hover:text-orange-200 underline underline-offset-4">Request a scoped estimate</Link>.</>
          )}
        </Reveal>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
export const FAQS = [
  { q: 'Do you work with businesses outside your own country?', a: 'Yes. We work remotely with businesses worldwide, including the US, UK, Canada, Australia and Europe. We schedule calls across time zones and keep communication clear and written so nothing gets lost.' },
  { q: 'How do your AI agents stay accurate and safe?', a: 'Agents are grounded in knowledge you approve, operate within defined boundaries, and can require human approval before sensitive actions. We test them against real scenarios before launch and keep a log of what they do.' },
  { q: 'Will 3D effects slow my website down?', a: 'We use 3D intentionally. Scenes are lazy-loaded, paused when off-screen and replaced with lightweight visuals on low-power devices or when visitors prefer reduced motion — performance is a requirement, not an afterthought.' },
  { q: 'Do I own the website and code?', a: 'Yes — agreed deliverables, including code, content and assets created for your project, are yours once the project is complete. Third-party services and licences remain under their own terms.' },
  { q: 'Can you guarantee SEO rankings or sales results?', a: 'No one can honestly guarantee rankings or revenue. We focus on the work that gives you the best chance of success and report transparently on what changes.' },
  { q: 'Do you offer white-label development for agencies?', a: 'Yes. We can build websites, AI agents and automations for agencies to deliver under their own brand. Tell us about your client pipeline in the inquiry form.' },
  { q: 'What happens after launch?', a: 'We offer post-launch support, ongoing maintenance and monthly retainers for continuous improvement, content, SEO or new features.' },
];

export const FaqSection: React.FC<{ hideHeading?: boolean }> = ({ hideHeading = false }) => {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby={hideHeading ? undefined : 'faq-title'} aria-label={hideHeading ? 'Frequently asked questions' : undefined} className={`${hideHeading ? 'pt-12 pb-24 md:pb-32' : 'py-24 md:py-32'} border-t border-white/[0.06]`}>
      <div className="container-x grid lg:grid-cols-12 gap-10">
        <div className={hideHeading ? 'hidden' : 'lg:col-span-4'}>
          <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Questions, <span className="serif-accent text-orange-400">answered.</span></span>} intro={<>Something else on your mind? Email <a className="text-orange-300 underline underline-offset-4" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</>} />
        </div>
        <Reveal className={hideHeading ? 'lg:col-span-10 lg:col-start-2' : 'lg:col-span-8'}>
          <ul className="border-t border-white/[0.08]">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className="border-b border-white/[0.08]">
                  <h3>
                    <button type="button" id={`faq-q-${i}`} aria-expanded={isOpen} aria-controls={`faq-a-${i}`} onClick={() => setOpen(isOpen ? null : i)} className="w-full flex items-center justify-between gap-6 py-6 text-left">
                      <span className="font-display text-lg md:text-xl text-[var(--color-ivory)]">{f.q}</span>
                      <span className={`grid place-items-center h-9 w-9 shrink-0 rounded-full border transition-colors ${isOpen ? 'bg-orange-500 border-orange-500 text-[#0b0d12]' : 'border-white/15 text-[var(--color-ivory-dim)]'}`}>
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>
                  </h3>
                  <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className={`grid transition-[grid-template-rows] duration-500 ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                    <div className="overflow-hidden">
                      <p className="pb-6 pr-14 text-[var(--color-ivory-dim)] leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

/* ------------------------------------------------------------------ */
/** Mounts the WebGL globe only once the CTA is close to the viewport. */
const CtaGlobe: React.FC = () => {
  const canRun3D = useCanRun3D();
  const ref = useRef<HTMLDivElement | null>(null);
  const [near, setNear] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} aria-hidden className="pointer-events-none absolute left-1/2 top-[66%] -translate-x-1/2 aspect-square w-[170%] sm:w-[120%] md:w-[88%] lg:w-[72%] [mask-image:linear-gradient(to_bottom,black_30%,transparent_60%)]">
      {canRun3D && near ? (
        <Suspense fallback={null}>
          <NetworkGlobe className="absolute inset-0 animate-panel-in" />
        </Suspense>
      ) : (
        <div className="absolute inset-[9%] rounded-full border border-white/10 bg-[radial-gradient(circle_at_50%_0%,rgba(255,107,31,0.22),transparent_45%),radial-gradient(rgba(255,255,255,0.18)_1px,transparent_1.5px)] [background-size:auto,14px_14px] shadow-[0_-30px_120px_-30px_rgba(255,107,31,0.45)]" />
      )}
    </div>
  );
};

export const FinalCta: React.FC<{ title?: React.ReactNode; text?: string }> = ({ title, text }) => (
  <section aria-labelledby="final-cta-title" className="py-20 md:py-28">
    <div className="container-x">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-white/10 bg-gradient-to-br from-[var(--color-midnight)] via-[#0a0f1e] to-[var(--color-ink)] px-6 pt-16 pb-48 md:px-16 md:pt-24 md:pb-72 text-center">
          <div aria-hidden className="absolute inset-0 grid-backdrop opacity-50" />
          <CtaGlobe />
          <div aria-hidden className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[720px] rounded-full bg-[radial-gradient(ellipse,rgba(255,107,31,0.28),transparent_65%)]" />
          <div className="relative">
            <p className="eyebrow mb-6">Start a project</p>
            <h2 id="final-cta-title" className="font-display font-semibold text-[clamp(2.3rem,6vw,5rem)] leading-[0.98] text-[var(--color-ivory)] max-w-4xl mx-auto">
              {title ?? <>Let’s build what your business <span className="serif-accent text-orange-400">needs next.</span></>}
            </h2>
            <p className="mt-6 max-w-xl mx-auto text-[var(--color-ivory-dim)] text-lg">
              {text ?? 'Tell us about your goals. We will reply with clear next steps — usually within one business day.'}
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <Link to="/contact" className="btn-primary">Start Your Project <ArrowRight className="w-4 h-4" /></Link>
              <a href={`mailto:${SITE.email}`} className="btn-ghost">Email {SITE.email}</a>
            </div>
          </div>
        </div>
      </Reveal>
    </div>
  </section>
);
