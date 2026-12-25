import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Building2, Globe2, Mail, ShieldCheck, Store, UserRound } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { useJsonLd } from '../hooks/useJsonLd';
import { PageHero } from '../components/ui/PageHero';
import { Reveal, SectionHeading } from '../components/ui/Reveal';
import { FinalCta } from '../components/home/HomeSections';
import { SITE } from '../data/site';

/**
 * About page. Everything here is a plain, checkable fact: who runs the studio,
 * the registered company behind the trading name, where the team works from,
 * and the tools we run in our own business. No invented clients, numbers or
 * office addresses (the registered office is not where the team works, so it
 * is deliberately not shown).
 */
export const AboutPage: React.FC = () => {
  usePageMetadata({
    title: 'About AIAUTOMY — Founder, Company & How We Work',
    description:
      'AIAUTOMY is an AI and digital studio founded by Naeema Tabassum, trading name of NAEEMASSTYLE LTD (England and Wales, no. 16667411), working remotely with businesses worldwide.',
  });

  useJsonLd({
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    url: `${SITE.url}/about`,
    name: 'About AIAUTOMY',
    mainEntity: {
      '@type': 'Organization',
      '@id': `${SITE.url}/#org`,
      name: SITE.name,
      legalName: SITE.company.legalName,
      url: `${SITE.url}/`,
      email: SITE.email,
      founder: { '@type': 'Person', name: SITE.founder },
      identifier: { '@type': 'PropertyValue', propertyID: 'UK Companies House company number', value: SITE.company.number },
      sameAs: [SITE.company.registerUrl, ...SITE.socials.map((s) => s.href)],
    },
  });

  const facts = [
    { icon: UserRound, label: 'Founder', value: SITE.founder },
    { icon: Building2, label: 'Company', value: `${SITE.company.legalName} — registered in ${SITE.company.jurisdiction}, company no. ${SITE.company.number}`, href: SITE.company.registerUrl, linkLabel: 'View on Companies House' },
    { icon: Globe2, label: 'Where we work', value: `Remote-first, from ${SITE.basedIn} — with clients worldwide, focused on the UK, US and Pakistan` },
    { icon: Mail, label: 'Contact', value: SITE.email, href: `mailto:${SITE.email}`, linkLabel: 'Send an email' },
  ];

  return (
    <>
      <PageHero
        video={{ name: 'page-about', label: 'A woman working on a laptop in a bright home office' }}
        eyebrow="About us"
        crumbs={[{ label: 'About' }]}
        title={<>A small studio, <span className="serif-accent text-orange-400">run by its founder.</span></>}
        intro={`AIAUTOMY is an AI and digital studio founded by ${SITE.founder}. We build AI agents, websites, automation and growth systems for businesses — and we run the same kind of tools in our own business first.`}
      />

      <section aria-labelledby="story-title" className="py-14 md:py-20 border-t border-white/[0.06]">
        <div className="container-x grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow="Our story" title={<span id="story-title">Built by someone who <span className="serif-accent text-orange-400">runs online businesses.</span></span>} />
          </div>
          <Reveal className="lg:col-span-7 space-y-5 text-[var(--color-ivory-dim)] leading-relaxed text-[17px]">
            <p>
              {SITE.founder} started AIAUTOMY around two years ago to help businesses use AI, automation and better websites in a practical way — without hype and without losing control of their customers or data.
            </p>
            <p>
              Before offering a system to clients, we use it ourselves. We built and ran our own online store, <strong className="text-[var(--color-ivory)]">Digital Studio By Naeema</strong> (closed in December 2026), and built <strong className="text-[var(--color-ivory)]">Relay</strong>, the social media AI agent that posted for it and now prepares video drafts for our own accounts. Our ecommerce growth agent and CafeBot are in development. You can see each one, honestly labelled, on our <Link to="/projects" className="text-orange-300 underline underline-offset-4 hover:text-orange-200">projects page</Link>.
            </p>
            <p>
              We are a remote-first studio based in {SITE.basedIn}, working with businesses across time zones. Most communication happens in writing, calls are scheduled at times that suit you, and nothing goes live until you have reviewed and approved it.
            </p>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="facts-title" className="py-14 md:py-20 border-t border-white/[0.06]">
        <div className="container-x">
          <SectionHeading eyebrow="Company details" title={<span id="facts-title">Who you are <span className="serif-accent text-orange-400">working with.</span></span>} className="mb-12" />
          <div className="grid sm:grid-cols-2 gap-4">
            {facts.map(({ icon: Icon, label, value, href, linkLabel }, i) => (
              <Reveal key={label} delay={i * 60}>
                <div className="h-full rounded-[24px] surface p-6 md:p-7">
                  <div className="flex items-center gap-3">
                    <span className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-400/20 grid place-items-center text-orange-300"><Icon className="w-5 h-5" aria-hidden /></span>
                    <p className="eyebrow">{label}</p>
                  </div>
                  <p className="mt-4 text-[var(--color-ivory)] text-lg leading-snug">{value}</p>
                  {href && (
                    <a
                      href={href}
                      {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="mt-4 inline-flex items-center gap-1.5 text-sm text-orange-300 hover:text-orange-200"
                    >
                      {linkLabel} <ArrowUpRight className="w-4 h-4" aria-hidden />
                      {href.startsWith('http') && <span className="sr-only"> (opens in a new tab)</span>}
                    </a>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="values-title" className="py-14 md:py-20 border-t border-white/[0.06]">
        <div className="container-x">
          <SectionHeading eyebrow="How we work" title={<span id="values-title">What you can <span className="serif-accent text-orange-400">expect from us.</span></span>} className="mb-12" />
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { icon: ShieldCheck, t: 'Honest by default', d: 'We never invent clients, reviews or results, and we label concepts as concepts. Prices on our pricing page are real starting points.' },
              { icon: Store, t: 'Tested on our own business', d: 'Our store and social media agent are real, running systems — so our advice comes from doing the work, not only from theory.' },
              { icon: UserRound, t: 'You stay in control', d: 'AI systems follow the rules you set. Sensitive actions can require a person to approve them, and your deliverables belong to you.' },
            ].map(({ icon: Icon, t, d }, i) => (
              <Reveal key={t} delay={i * 60}>
                <div className="h-full rounded-[24px] surface p-6 md:p-7">
                  <Icon className="w-6 h-6 text-orange-300" aria-hidden />
                  <h3 className="mt-5 text-xl text-[var(--color-ivory)]">{t}</h3>
                  <p className="mt-2 text-[var(--color-ivory-dim)] leading-relaxed">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link to="/how-it-works" className="btn-ghost">See our process <ArrowRight className="w-4 h-4" aria-hidden /></Link>
            <Link to="/projects" className="btn-ghost">View our projects <ArrowRight className="w-4 h-4" aria-hidden /></Link>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
};
