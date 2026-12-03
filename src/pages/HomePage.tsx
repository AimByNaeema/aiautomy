import React, { Suspense, lazy, useEffect, useState } from 'react';
import { useCanRun3D } from '../hooks/useCanRun3D';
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
import { SectionRail, type RailSection } from '../components/ui/SectionRail';

const LightFieldBackground = lazy(() => import('../components/three/LightFieldBackground'));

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

/**
 * Full-page 3D backdrop. Mounted after the page has painted and the browser is
 * idle, so it never slows the first view. Devices that can't (or visitors who
 * prefer reduced motion) get the same soft lights as a still, CSS-only layer.
 */
const HomeBackdrop: React.FC = () => {
  const canRun3D = useCanRun3D();
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!canRun3D) return;
    const t = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(t);
  }, [canRun3D]);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 home-starfield" />
      <div className="travel-flash absolute inset-0 opacity-0" />
      {ready && (
        <Suspense fallback={null}>
          <LightFieldBackground className="absolute inset-0 animate-backdrop-in" />
        </Suspense>
      )}
      {/* keeps the centre column calm so text always reads clearly */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,7,12,0.35)_0%,rgba(5,7,12,0.08)_55%,transparent_80%)]" />
    </div>
  );
};

export const HomePage: React.FC = () => {
  usePageMetadata({
    title: 'AIAUTOMY — AI Automation Agency & 3D Web Studio | UK, USA & Pakistan',
    description:
      'AIAUTOMY builds AI agents and chatbots, premium 3D websites, business automation, AI marketing, video and SEO for businesses in the UK, USA, Pakistan, Canada, Australia and worldwide.',
  });

  return (
    <>
      <HomeBackdrop />
      <CustomCursor />
      <SectionRail sections={HOME_SECTIONS} />
      <div className="relative z-[1]" data-travel-root>
      <HeroSection />
      <DisciplineStrip />
      <ServicesGrid />
      <ServicesExplorer />
      <PortfolioShowcase />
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
