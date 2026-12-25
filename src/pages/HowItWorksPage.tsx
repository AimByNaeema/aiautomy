import React from 'react';
import { CheckCircle2, Database, FileLock2, KeyRound, ShieldCheck, UserCheck } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { PageHero } from '../components/ui/PageHero';
import { Reveal, SectionHeading } from '../components/ui/Reveal';
import { ProcessSection, FinalCta } from '../components/home/HomeSections';

export const HowItWorksPage: React.FC = () => {
  usePageMetadata({
    title: 'Our Process, Human Approval & Security | AIAUTOMY',
    description:
      'Discover, strategize, design, engineer, review, launch & evolve — plus the human approval controls and security practices behind every AI system we build.',
  });

  return (
    <>
      <PageHero
        video={{ name: 'page-how-it-works', label: 'Three moments from an AIAUTOMY promo reel: slow replies, an AI agent replying in seconds, and less busywork' }}
        eyebrow="Process"
        crumbs={[{ label: 'Process' }]}
        title={<>Structured delivery. <span className="serif-accent text-orange-400">No surprises.</span></>}
        intro="Every project follows the same six stages, with clear outputs and your approval before launch. AI systems also follow strict rules on oversight, data and access."
      />
      <ProcessSection />

      <section id="human-approval" aria-labelledby="approval-title" className="py-14 md:py-20 border-t border-white/[0.06] scroll-mt-24">
        <div className="container-x grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Human approval" title={<span id="approval-title">AI that knows when to <span className="serif-accent text-orange-400">ask.</span></span>} intro="We define which actions an AI system may take on its own and which always need a person. Refunds, outbound messages, bookings above a threshold or anything sensitive can be routed for approval." />
          </div>
          <Reveal className="lg:col-span-7" delay={80}>
            <div className="rounded-[28px] surface p-6 md:p-8">
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                <p className="font-mono text-xs text-[var(--color-ivory-dim)]">Example approval request</p>
                <span className="text-[10px] font-mono uppercase rounded-full bg-amber-500/15 text-amber-200 px-2.5 py-1 border border-amber-400/20">Awaiting decision</span>
              </div>
              <p className="mt-5 text-[var(--color-ivory)]">Reservation assistant wants to confirm a booking for <strong>14 guests</strong> on Saturday at 19:30.</p>
              <p className="mt-2 text-sm text-[var(--color-ivory-dim)]">Rule triggered: group bookings over 10 guests require manager approval.</p>
              <div className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
                <div className="rounded-xl border border-white/[0.06] p-3"><span className="block text-[11px] font-mono text-[var(--color-ivory-dim)]">Evidence</span>Customer request + table availability</div>
                <div className="rounded-xl border border-white/[0.06] p-3"><span className="block text-[11px] font-mono text-[var(--color-ivory-dim)]">Logged</span>Action, reasoning and final decision</div>
              </div>
              <p className="mt-6 text-xs text-[var(--color-ivory-dim)]">Illustrative example of how approval gates are presented to your team.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="security" aria-labelledby="security-title" className="py-14 md:py-20 border-t border-white/[0.06] scroll-mt-24">
        <div className="container-x">
          <SectionHeading eyebrow="Security & data" title={<span id="security-title">Secure by <span className="serif-accent text-orange-400">default.</span></span>} className="mb-12" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { icon: KeyRound, t: 'Server-side secrets', d: 'API keys and credentials stay on the server — never in browser code.' },
              { icon: ShieldCheck, t: 'Role-based access', d: 'Admin areas and sensitive data are restricted to authorised users.' },
              { icon: Database, t: 'Approved knowledge only', d: 'AI agents answer from the content and data you approve.' },
              { icon: UserCheck, t: 'Human checkpoints', d: 'Sensitive actions can require a person to review and confirm.' },
              { icon: FileLock2, t: 'Encrypted transport', d: 'Sites and APIs are served over HTTPS/TLS.' },
              { icon: CheckCircle2, t: 'Your ownership', d: 'Agreed deliverables and project data belong to you.' },
            ].map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={(i % 3) * 60} className="rounded-[24px] surface p-6">
                <Icon className="w-5 h-5 text-orange-400" />
                <h3 className="mt-5 font-semibold text-[var(--color-ivory)]">{t}</h3>
                <p className="mt-2 text-sm text-[var(--color-ivory-dim)] leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FinalCta />
    </>
  );
};
