import React from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { HeroSection } from '../components/home/HeroSection';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { PortfolioShowcase } from '../components/home/PortfolioShowcase';
import { AiDemoSection } from '../components/home/AiDemoSection';
import { ProjectPlanner } from '../components/home/ProjectPlanner';
import {
  DisciplineStrip,
  ProcessSection,
  WhySection,
  FinalCta,
} from '../components/home/HomeSections';

import { OfferBanner } from '../components/ui/OfferBanner';
import { SectionRail, type RailSection } from '../components/ui/SectionRail';

const HOME_SECTIONS: RailSection[] = [
  { id: 'hero', label: 'Start' },
  { id: 'capabilities', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'planner', label: 'Planner' },
  { id: 'ai-demos', label: 'AI demos' },
  { id: 'process', label: 'Process' },
  { id: 'why', label: 'Why us' },
  { id: 'start', label: 'Contact' },
];

export const HomePage: React.FC = () => {
  usePageMetadata({
    title: 'AIAUTOMY — AI Automation Agency & 3D Web Studio | UK, USA & Pakistan',
    description:
      'AIAUTOMY builds AI agents and chatbots, premium 3D websites, business automation, AI marketing, video and SEO for businesses in the UK, USA, Pakistan, Canada, Australia and worldwide.',
  });

  // Kept short on purpose: the services explorer and industries montage live on
  // /services and /industries (both in the main menu), so they are not repeated here.
  return (
    <>
      <SectionRail sections={HOME_SECTIONS} />
      <div className="relative z-[1]" data-travel-root>
      <HeroSection />
      <OfferBanner />
      <DisciplineStrip />
      <ServicesGrid headingOnly />
      <PortfolioShowcase minimal />
      <ProjectPlanner />
      <AiDemoSection />
      <ProcessSection />
      <WhySection />
      <FinalCta />
      </div>
    </>
  );
};
