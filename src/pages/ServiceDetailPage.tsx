import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { NotFoundPage } from './NotFoundPage';
import { ArrowRight, ArrowUpRight, Check, Info } from 'lucide-react';
import { SERVICES, getServiceBySlug, serviceHref } from '../data/services';
import { PORTFOLIO } from '../data/portfolio';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { useJsonLd } from '../hooks/useJsonLd';
import { PageHero } from '../components/ui/PageHero';
import { Reveal, SectionHeading } from '../components/ui/Reveal';
import { PageVideo } from '../components/ui/PageVideo';
import { ServiceCard } from '../components/home/ServicesGrid';
import { StatusBadge } from '../components/home/PortfolioShowcase';
import { FaqSection, FinalCta, PROCESS } from '../components/home/HomeSections';
import { SITE, offerIsLive } from '../data/site';

const SERVICE_SHOWCASE_LABEL: Record<string, string> = {
  'web-3d-development': 'A team planning a website with sticky notes on a glass wall',
  'ai-agents': 'Someone using a futuristic assistant interface at home',
  'business-automation': 'A developer building software on two screens of code',
  'ai-marketing': 'A marketer reviewing social media on a laptop',
  'ai-video': 'Colour grading footage in video editing software',
  'ai-seo': 'Browsing websites on a tablet with a stylus',
  'lead-generation': 'Overhead view of two people closing a deal at a desk',
  'ecommerce-ai': 'A shopper ordering groceries on a holographic screen',
  'data-intelligence': 'Reports and charts beside a laptop and phone',
  'custom-engineering': 'Engineers working in a server room',
};

const SERVICE_PAGE_VIDEO_LABEL: Record<string, string> = {
  'web-3d-development': 'A designer creating a website layout on a drawing tablet',
  'ai-agents': 'A humanoid robot greeting visitors',
  'business-automation': 'Three moments from an AIAUTOMY demo reel: café orders piling up, an order board tracking each one, and customers told automatically',
  'ai-marketing': 'Three moments from an AIAUTOMY promo reel about handing repetitive jobs to AI',
  'ai-video': 'A video editor cutting footage on a desktop computer',
  'ai-seo': 'Someone researching websites on a laptop',
  'lead-generation': 'Two business people shaking hands on a deal',
  'ecommerce-ai': 'A warehouse worker checking stock for online orders',
  'data-intelligence': 'Reviewing colourful charts with a calculator',
  'custom-engineering': 'Developers writing code on their laptops',
};

export const ServiceDetailPage: React.FC<{ slug?: string }> = ({ slug: slugProp }) => {
  const params = useParams();
  const service = getServiceBySlug(slugProp ?? params.slug);

  usePageMetadata({
    title: service ? `${service.seoTitle ?? service.title} | AIAUTOMY` : 'Services | AIAUTOMY',
    description: service ? service.seoDescription ?? `${service.summary} ${service.tagline}` : 'AIAUTOMY services.',
  });

  // Service FAQs: offer-only answers drop out automatically once the offer ends.
  const faqs = (service?.faqs ?? []).filter((f) => !f.offerOnly || offerIsLive());

  useJsonLd(
    service
      ? {
          '@context': 'https://schema.org',
          '@graph': [
          {
          '@type': 'Service',
          name: service.title,
          description: service.intro,
          serviceType: service.title,
          areaServed: SITE.areaServed.map((name) => ({ '@type': 'Country', name })),
          provider: { '@type': 'Organization', name: SITE.name, url: SITE.url },
          url: `${SITE.url}${serviceHref(service)}`,
          },
          ...(faqs.length
            ? [{
                '@type': 'FAQPage',
                mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
              }]
            : []),
          ],
        }
      : null
  );

  if (!service) return <NotFoundPage />;

  const related = SERVICES.filter((s) => s.slug !== service.slug && (s.group === service.group)).slice(0, 3);
  const projects = PORTFOLIO.filter((p) => p.services.includes(service.slug));

  return (
    <div>
      <PageHero
        eyebrow={service.group}
        crumbs={[{ label: 'Services', href: '/services' }, { label: service.shortTitle }]}
        title={service.heroTitle ?? service.title}
        intro={service.intro}
        video={{ name: `page-${service.slug}`, label: SERVICE_PAGE_VIDEO_LABEL[service.slug] ?? `${service.title} in action` }}
        aside={
          <Reveal className="rounded-[28px] glass p-7">
            <p className="serif-accent text-3xl leading-tight text-orange-200">“{service.tagline}”</p>
            <p className="mt-5 text-sm text-[var(--color-ivory-dim)]">Ideal for</p>
            <ul className="mt-3 space-y-2">
              {service.idealFor.map((x) => (
                <li key={x} className="flex gap-2 text-sm text-[var(--color-ivory)]"><span className="text-orange-400">—</span>{x}</li>
              ))}
            </ul>
          </Reveal>
        }
      >
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to={`/contact?services=${service.slug}`} className="btn-primary">Start {/^[aeiou]/i.test(service.shortTitle) ? 'an' : 'a'} {service.shortTitle} project <ArrowRight className="w-4 h-4" /></Link>
          <a href="#capabilities-list" className="btn-ghost">See capabilities</a>
        </div>
      </PageHero>

      <section aria-label={`${service.title} showcase`} className="pb-24">
        <div className="container-x">
          <Reveal>
            <PageVideo name={`showcase-${service.slug}`} label={SERVICE_SHOWCASE_LABEL[service.slug] ?? `${service.title} in practice`} />
          </Reveal>
        </div>
      </section>

      <section id="capabilities-list" aria-labelledby="cap-title" className="py-14 md:py-20 border-t border-white/[0.06]">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="Capabilities" title={<span id="cap-title">What’s <span className="serif-accent text-orange-400">included.</span></span>} intro="Pick one capability or combine several — every engagement is scoped to what you need." />
          </div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 border-t border-l border-white/[0.06]">
            {service.capabilities.map((c, i) => (
              <Reveal as="li" key={c} delay={(i % 2) * 60} className="flex items-center gap-4 border-r border-b border-white/[0.06] px-5 py-5 hover:bg-white/[0.02] transition-colors">
                <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400/80" />
                <span className="text-[var(--color-ivory)]">{c}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="outcomes-title" className="py-14 md:py-20 border-t border-white/[0.06]">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <SectionHeading eyebrow="What you get" title={<span id="outcomes-title">Designed for <span className="serif-accent text-orange-400">outcomes.</span></span>} />
          </div>
          <div className="lg:col-span-8 grid sm:grid-cols-2 gap-4">
            {service.outcomes.map((o, i) => (
              <Reveal key={o} delay={i * 60} className="rounded-[24px] surface p-6 flex gap-4">
                <span className="grid place-items-center h-9 w-9 shrink-0 rounded-xl bg-orange-500/15 text-orange-300"><Check className="w-4 h-4" /></span>
                <p className="text-[var(--color-ivory)] leading-relaxed">{o}</p>
              </Reveal>
            ))}
            {service.note && (
              <Reveal className="sm:col-span-2 rounded-[24px] border border-blue-400/20 bg-blue-500/[0.06] p-6 flex gap-4">
                <Info className="w-5 h-5 shrink-0 text-blue-300 mt-0.5" />
                <p className="text-sm text-[var(--color-ivory)] leading-relaxed">{service.note}</p>
              </Reveal>
            )}
          </div>
        </div>
      </section>

      <section aria-labelledby="svc-process-title" className="py-14 md:py-20 border-t border-white/[0.06]">
        <div className="container-x">
          <SectionHeading eyebrow="How it runs" title={<span id="svc-process-title">Our six-stage <span className="serif-accent text-orange-400">process.</span></span>} className="mb-12" />
          <ol className="grid sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {PROCESS.map((p, i) => (
              <Reveal as="li" key={p.n} delay={i * 50} className="rounded-[22px] surface p-5">
                <h3 className="font-display text-xl text-[var(--color-ivory)]">{p.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--color-ivory-dim)]">{p.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-8"><Link to="/how-it-works" className="text-sm text-orange-300 hover:text-orange-200 inline-flex items-center gap-2">Read about our process and safeguards <ArrowUpRight className="w-4 h-4" /></Link></Reveal>
        </div>
      </section>

      {projects.length > 0 && (
        <section aria-labelledby="svc-work-title" className="py-14 md:py-20 border-t border-white/[0.06]">
          <div className="container-x">
            <SectionHeading eyebrow="Related work" title={<span id="svc-work-title">Projects &amp; <span className="serif-accent text-orange-400">concepts.</span></span>} className="mb-10" />
            <div className="grid md:grid-cols-2 gap-4">
              {projects.map((p) => (
                <Reveal key={p.slug}>
                  <Link to={`/projects#${p.slug}`} className="group flex items-start justify-between gap-6 rounded-[24px] surface p-6 hover:border-white/20 transition-colors">
                    <span>
                      <StatusBadge status={p.status} />
                      <span className="block mt-3 font-display text-2xl text-[var(--color-ivory)]">{p.name}</span>
                      <span className="block mt-2 text-sm text-[var(--color-ivory-dim)]">{p.summary}</span>
                    </span>
                    <ArrowUpRight className="w-5 h-5 shrink-0 text-[var(--color-ivory-dim)] group-hover:text-orange-300" />
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section aria-labelledby="related-title" className="py-14 md:py-20 border-t border-white/[0.06]">
          <div className="container-x">
            <SectionHeading eyebrow="Pairs well with" title={<span id="related-title">Related <span className="serif-accent text-orange-400">services.</span></span>} className="mb-10" />
            <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-4">
              {related.map((s, i) => <ServiceCard key={s.slug} service={s} index={i} imageVariant="none" />)}
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && <FaqSection items={faqs} />}

      <FinalCta title={<>Ready to talk about <span className="serif-accent text-orange-400">{service.shortTitle}?</span></>} />
    </div>
  );
};
