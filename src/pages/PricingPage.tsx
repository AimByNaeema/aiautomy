import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ClipboardList, MessagesSquare, FileCheck2 } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { PageHero } from '../components/ui/PageHero';
import { OfferBanner } from '../components/ui/OfferBanner';
import { Reveal, SectionHeading } from '../components/ui/Reveal';
import { PricingModels, FaqSection, FinalCta } from '../components/home/HomeSections';

export const PricingPage: React.FC = () => {
  usePageMetadata({
    title: 'Pricing & Project Scoping | AIAUTOMY',
    description:
      'Starting prices for websites and AI agents, plus custom quotes for advanced AI systems, enterprise projects, retainers and maintenance. Transparent scoping, no surprises.',
  });

  return (
    <>
      <PageHero
        video={{ name: 'page-pricing', label: 'Someone working out costs with a calculator and charts' }}
        eyebrow="Pricing"
        crumbs={[{ label: 'Pricing' }]}
        title={<>Invest with <span className="serif-accent text-orange-400">clarity.</span></>}
        intro="Typical projects have published starting points. Advanced and bespoke work is quoted after a short scoping conversation, so you only pay for what your business actually needs."
      >
        <Link to="/contact" className="btn-primary">Get a scoped estimate <ArrowRight className="w-4 h-4" /></Link>
      </PageHero>
      <OfferBanner />
      <PricingModels />
      <section aria-labelledby="scoping-title" className="py-14 md:py-20 border-t border-white/[0.06]">
        <div className="container-x">
          <SectionHeading eyebrow="How scoping works" title={<span id="scoping-title">From enquiry to <span className="serif-accent text-orange-400">clear proposal.</span></span>} className="mb-12" />
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: ClipboardList, t: 'Share your goals', d: 'Use the inquiry form to select services, a budget range, timeline and a short description.' },
              { icon: MessagesSquare, t: 'Scoping conversation', d: 'We review your request, ask focused questions and suggest the right approach — remotely, across time zones.' },
              { icon: FileCheck2, t: 'Written proposal', d: 'You receive scope, deliverables, timeline and price in writing before any work begins.' },
            ].map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 80} className="rounded-[24px] surface p-7">
                <Icon className="w-6 h-6 text-orange-400" />
                <h3 className="mt-6 font-display text-2xl text-[var(--color-ivory)]">{t}</h3>
                <p className="mt-2 text-sm text-[var(--color-ivory-dim)] leading-relaxed">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <FaqSection />
      <FinalCta />
    </>
  );
};
