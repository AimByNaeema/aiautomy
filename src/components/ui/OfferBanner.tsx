import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { OFFER, offerIsLive } from '../../data/site';
import { Reveal } from './Reveal';

/** The current offer (src/data/site.ts). Hidden once the offer has ended. */
export const OfferBanner: React.FC<{ className?: string }> = ({ className = '' }) => {
  if (!offerIsLive()) return null;
  return (
    <section aria-labelledby="offer-title" className={`py-10 md:py-14 ${className}`}>
      <div className="container-x">
        <Reveal>
          <div className="relative overflow-hidden rounded-[28px] border border-orange-400/35 bg-gradient-to-br from-orange-500/[0.14] via-[var(--color-graphite)]/70 to-[var(--color-midnight)]/70 p-7 md:p-10">
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-orange-300">
                  <Sparkles className="h-4 w-4" aria-hidden /> {OFFER.eyebrow}
                </p>
                <h2 id="offer-title" className="mt-3 font-display text-3xl md:text-4xl text-[var(--color-ivory)]">{OFFER.title}</h2>
                <p className="mt-3 text-[var(--color-ivory-dim)] leading-relaxed">{OFFER.text}</p>
                <p className="mt-4 text-xs font-mono uppercase tracking-wider text-orange-200/90">{OFFER.endsLabel}</p>
              </div>
              <Link to={OFFER.href} className="btn-primary shrink-0 self-start md:self-center">
                {OFFER.cta} <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default OfferBanner;
