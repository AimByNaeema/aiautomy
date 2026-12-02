import React from 'react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { HeroSection } from '../components/home/HeroSection';
import { ServicesGrid } from '../components/home/ServicesGrid';
import { ServicesExplorer } from '../components/home/ServicesExplorer';
import { PortfolioShowcase } from '../components/home/PortfolioShowcase';
import { AiDemoSection } from '../components/home/AiDemoSection';
import {
  DisciplineStrip,
  IndustriesSection,
  ProcessSection,
  WhySection,
  PricingModels,
  FaqSection,
  FinalCta,
} from '../components/home/HomeSections';

export const HomePage: React.FC = () => {
  usePageMetadata({
    title: 'AIAUTOMY — AI Automation Agency & 3D Web Studio | UK, USA & Pakistan',
    description:
      'AIAUTOMY builds AI agents and chatbots, premium 3D websites, business automation, AI marketing, video and SEO for businesses in the UK, USA, Pakistan, Canada, Australia and worldwide.',
  });

  return (
    <>
      <HeroSection />
      <DisciplineStrip />
      <ServicesGrid />
      <ServicesExplorer />
      <PortfolioShowcase />
      <AiDemoSection />
      <IndustriesSection />
      <ProcessSection />
      <WhySection />
      <PricingModels compact />
      <FaqSection />
      <FinalCta />
    </>
  );
};
