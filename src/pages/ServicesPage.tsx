import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { useJsonLd } from '../hooks/useJsonLd';
import { PageHero } from '../components/ui/PageHero';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { ServicesExplorer } from '../components/home/ServicesExplorer';
import { FinalCta } from '../components/home/HomeSections';
import { SERVICES, SERVICE_GROUPS, serviceHref } from '../data/services';
import { SITE } from '../data/site';

export const ServicesPage: React.FC = () => {
  usePageMetadata({
    title: 'Services — AI Agents, Web & 3D, Automation, Marketing, SEO | AIAUTOMY',
    description:
      'Ten connected disciplines: AI web & 3D development, AI agents, business automation, AI marketing, AI video, AI SEO, lead generation, ecommerce AI, data & BI and custom engineering.',
  });
  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'AIAUTOMY services',
    itemListElement: SERVICES.map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.title, url: `${SITE.url}${serviceHref(s)}` })),
  });

  return (
    <>
      <PageHero
        video={{ name: 'page-services', label: 'The AIAUTOMY website open on a laptop, showing an AI agent answering in seconds' }}
        eyebrow="Services ecosystem"
        crumbs={[{ label: 'Services' }]}
        title={<>Everything your business needs to <span className="serif-accent text-orange-400">build, automate and grow.</span></>}
        intro="Ten disciplines delivered by one studio — so your website, AI agents, automations and marketing are designed to work together from the start."
      >
        <div className="flex flex-wrap gap-3">
          {SERVICE_GROUPS.map((g) => (
            <span key={g.id} className="chip !py-2 !px-4 !text-sm"><strong className="text-[var(--color-ivory)] font-semibold">{g.label}</strong> · {g.description}</span>
          ))}
        </div>
        <Link to="/contact" className="btn-primary mt-8">Start a project <ArrowRight className="w-4 h-4" /></Link>
      </PageHero>
      <ServicesExplorer />
      <ServicesGrid imageVariant="render" />
      <FinalCta />
    </>
  );
};
