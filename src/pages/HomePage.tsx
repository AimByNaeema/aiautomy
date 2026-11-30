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
    title: 'AIAUTOMY — AI Agency & Premium Web Studio | AI Agents, 3D Websites, Automation',
    description:
      'AIAUTOMY engineers AI agents, premium 3D websites, business automation, AI marketing, video and SEO for businesses in the US, UK, Canada, Australia, Europe and worldwide.',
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
