import React from 'react';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { CardVideo } from '../ui/CardVideo';

/** Full-width studio montage: every discipline in one looping film. */
export const ServicesExplorer: React.FC = () => (
  <section id="explorer" aria-labelledby="explorer-title" className="relative py-14 md:py-20 border-y border-white/[0.06] bg-gradient-to-b from-[var(--color-midnight)]/40 via-transparent to-transparent">
    <div className="container-x">
      <SectionHeading
        eyebrow="Inside the studio"
        align="center"
        title={<span id="explorer-title">See how the pieces <span className="serif-accent text-orange-400">connect.</span></span>}
        intro="Websites, AI agents, automation, content, ecommerce and data — built by one team and designed to work together."
        className="mb-12"
      />
      <Reveal>
        <div className="relative overflow-hidden rounded-[32px] ring-1 ring-white/10 shadow-[0_50px_100px_-50px_rgba(255,107,31,0.45)] aspect-[16/10] md:aspect-[16/8] lg:aspect-[16/7]">
          <CardVideo
            src="/videos/explorer-montage.mp4"
            poster="/videos/explorer-montage.webp"
            label="Montage of the kinds of work our systems support: an office, support agents, content planning, a video shoot, ecommerce packing, engineering, a data presentation and code"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </Reveal>
    </div>
  </section>
);
