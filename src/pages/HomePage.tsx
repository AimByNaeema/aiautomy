import React from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { HeroSection } from '../components/home/HeroSection';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { ServicesExplorer } from '../components/home/ServicesExplorer';
import { PortfolioShowcase } from '../components/home/PortfolioShowcase';
import { AiDemoSection } from '../components/home/AiDemoSection';
import { ProjectPlanner } from '../components/home/ProjectPlanner';
import {
  DisciplineStrip,
  IndustriesSection,
  ProcessSection,
  WhySection,
  FinalCta,
} from '../components/home/HomeSections';

import { CustomCursor } from '../components/ui/CustomCursor';
import { OfferBanner } from '../components/ui/OfferBanner';
import { SectionRail, type RailSection } from '../components/ui/SectionRail';

const HOME_SECTIONS: RailSection[] = [
  { id: 'hero', label: 'Start' },
  { id: 'capabilities', label: 'Services' },
  { id: 'explorer', label: 'Explore' },
  { id: 'work', label: 'Work' },
  { id: 'planner', label: 'Planner' },
  { id: 'ai-demos', label: 'AI demos' },
  { id: 'industries', label: 'Industries' },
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

  return (
    <>
      <CustomCursor />
      <SectionRail sections={HOME_SECTIONS} />
      <div className="relative z-[1]" data-travel-root>
      <HeroSection />
      <OfferBanner />
      <DisciplineStrip />
      <ServicesGrid headingOnly />
      <ServicesExplorer />
      <PortfolioShowcase minimal />
      <ProjectPlanner />
      <AiDemoSection />
      <IndustriesSection />
      <ProcessSection />
      <WhySection />
      <FinalCta />
      </div>
    </>
  );
};
