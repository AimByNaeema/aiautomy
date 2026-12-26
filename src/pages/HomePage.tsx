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
    title: 'AIAUTOMY | AI Agents & Business Automation for Growing Businesses',
    description:
      'AIAUTOMY builds AI agents and business automation that answer enquiries 24/7, qualify leads, book appointments and connect your tools. Free demo.',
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
