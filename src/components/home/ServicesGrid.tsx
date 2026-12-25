import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type Service, serviceHref } from '../../data/services';
import { Reveal, SectionHeading } from '../ui/Reveal';
import { RenderImage, type RenderKey } from '../ui/RenderImage';
import { useTilt, TiltLayers } from '../ui/TiltCard';
import { CardVideo } from '../ui/CardVideo';

/**
 * Home-page service cards that show a short looping clip instead of a photo
 * (Mixkit Stock Video Free License; built by scripts/videos/build-card-videos.sh).
 * Marketing, leads, data and custom cards use AIAUTOMY's own reels instead of
 * stock team scenes (scripts/videos/build-own-reel-clips.sh).
 */
const v = (name: string, label: string) => ({ src: `/videos/${name}.mp4`, poster: `/videos/${name}.webp`, label });
const SERVICE_VIDEO: Partial<Record<string, { src: string; poster: string; label: string }>> = {
  'web-3d-development': v('service-web', 'A web designer typing on a laptop at a bright wooden desk'),
  'ai-agents': v('service-ai-agents', 'A humanoid robot turning its head and moving its eyes'),
  'business-automation': v('service-automation', 'A woman smiling as she finishes her work on a laptop in an office'),
  'ai-marketing': v('service-marketing', 'An AIAUTOMY promo reel listing three jobs an AI agent can take over'),
  'ai-video': v('service-video', 'A creator setting up a camera and lights for a video shoot'),
  'ai-seo': v('service-seo', 'A marketer reviewing website analytics on a laptop'),
  'lead-generation': v('service-leads', 'An AIAUTOMY demo reel: an AI assistant replying to a property enquiry at night'),
  'ecommerce-ai': v('service-ecommerce', 'A couple choosing a product to buy online on a laptop'),
  'data-intelligence': v('service-data', 'A hand scrolling through sales charts on a tablet beside a cup of coffee'),
  'custom-engineering': v('service-custom', 'An AIAUTOMY promo reel: an AI agent replying to a customer in seconds'),
};

const tintBg: Record<Service['tint'], string> = {
  orange: 'from-orange-500/[0.07]',
  blue: 'from-blue-500/[0.08]',
  ivory: 'from-white/[0.05]',
};

/** `headingOnly`: show just the clip and the service name (home page). */
export const ServiceCard: React.FC<{ service: Service; large?: boolean; index?: number; imageVariant?: 'photo' | 'render' | 'none'; headingOnly?: boolean }> = ({ service, large, index = 0, imageVariant = 'photo', headingOnly = false }) => {
  const tilt = useTilt<HTMLAnchorElement>(large ? 4 : 6);
  return (
    <Reveal delay={(index % 3) * 80} className={`h-full ${large ? 'md:col-span-2 lg:col-span-3' : 'lg:col-span-2'}`}>
      <Link
        to={serviceHref(service)}
        {...tilt}
        className={`tilt-card group relative flex h-full flex-col overflow-hidden rounded-[28px] surface bg-gradient-to-b ${tintBg[service.tint]} to-transparent ${headingOnly ? 'p-3 sm:p-6' : 'p-6'} md:p-7 hover:border-white/20 hover:shadow-[0_40px_80px_-40px_rgba(255,107,31,0.45)]`}
        aria-label={`${service.title} — view service details`}
      >
        <TiltLayers />
        {!headingOnly && (
        <div className="relative z-[2] flex items-center justify-end">
          <span className="chip !text-[10px] font-mono uppercase tracking-wider">{service.group}</span>
        </div>
        )}
{imageVariant === 'photo' && SERVICE_VIDEO[service.slug] ? (
        <CardVideo
          {...SERVICE_VIDEO[service.slug]!}
          className={`relative z-[2] ${headingOnly ? 'mb-3 sm:mb-5' : 'my-5'} rounded-2xl border border-white/[0.06] ${large ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}
        />
      ) : imageVariant !== 'none' && (
        <RenderImage
          name={service.slug as RenderKey}
          variant={imageVariant === 'render' ? 'render' : 'photo'}
          alt={`Illustration for ${service.title}`}
          className={`relative z-[2] my-5 rounded-2xl border border-white/[0.06] ${large ? 'aspect-[16/8]' : 'aspect-[16/10]'}`}
          sizes={large ? '(min-width: 1024px) 45vw, (min-width: 768px) 90vw, 100vw' : '(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw'}
        />
        )}
        <h3 className={`relative z-[2] font-display ${headingOnly ? 'text-[15px] sm:text-2xl' : 'text-2xl'} leading-tight text-[var(--color-ivory)]`}>{service.title}</h3>
        {!headingOnly && (<>
        <p className="relative z-[2] mt-3 text-sm leading-relaxed text-[var(--color-ivory-dim)]">{service.summary}</p>
        <ul className="relative z-[2] mt-5 flex flex-wrap gap-1.5" aria-label="Key capabilities">
          {service.capabilities.slice(0, large ? 6 : 4).map((c) => (
            <li key={c} className="chip !text-[11px]">{c}</li>
          ))}
        </ul>
        <span className="relative z-[2] mt-auto pt-6 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 group-hover:text-orange-200">
          Explore service
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
        </>)}
      </Link>
    </Reveal>
  );
};

export const ServicesGrid: React.FC<{ showHeading?: boolean; imageVariant?: 'photo' | 'render'; headingOnly?: boolean }> = ({ showHeading = true, imageVariant = 'photo', headingOnly = false }) => (
  <section id="capabilities" aria-labelledby="capabilities-title" className="relative py-14 md:py-20">
    <div className="container-x">
      {showHeading && (
        <div className="grid lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow="Capabilities"
              title={
                <span id="capabilities-title">
                  One studio. Ten disciplines. <span className="serif-accent text-orange-400">One connected system.</span>
                </span>
              }
            />
          </div>
          <Reveal className="lg:col-span-4 text-[var(--color-ivory-dim)] leading-relaxed">
            From the website your customers see to the agents and automations working behind it — we design, build and connect every layer so it performs as one.
          </Reveal>
        </div>
      )}
      <div className={`grid ${headingOnly ? 'grid-cols-2 gap-3 sm:gap-4' : 'gap-4'} md:grid-cols-2 lg:grid-cols-6 md:gap-5`}>
        {SERVICES.map((s, i) => (
          <ServiceCard key={s.slug} service={s} large={i < 2 || i >= 8} index={i} imageVariant={imageVariant} headingOnly={headingOnly} />
        ))}
      </div>
    </div>
  </section>
);
