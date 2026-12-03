import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { PageHero } from '../components/ui/PageHero';
import { FaqSection, FinalCta, FAQS } from '../components/home/HomeSections';

export const FaqPage: React.FC = () => {
  usePageMetadata({
    title: 'FAQ — Questions About Working With AIAUTOMY',
    description:
      'Answers about working with AIAUTOMY: remote delivery worldwide, AI agent safety, 3D website performance, code ownership, SEO expectations, white-label work and support after launch.',
  });

  // FAQPage structured data built from the same answers shown on the page.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHero
        video={{ name: 'page-faq', label: 'Hands typing a message on a laptop' }}
        eyebrow="FAQ"
        crumbs={[{ label: 'FAQ' }]}
        title={<>Questions, <span className="serif-accent text-orange-400">answered.</span></>}
        intro="How we work, what you own, how our AI stays safe and what happens after launch."
      >
        <Link to="/contact" className="btn-primary">Ask us something else <ArrowRight className="w-4 h-4" /></Link>
      </PageHero>
      <FaqSection hideHeading />
      <FinalCta />
    </>
  );
};
