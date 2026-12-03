// ============================================================================
// Portfolio — honest labelling matters here.
//
//   in_development → real AIAUTOMY projects currently being built
//   live           → shipped work (add real client projects here when ready)
//   concept        → studio concepts that demonstrate capabilities; NOT client work
//
// Never add clients, testimonials, metrics or results that are not real.
// ============================================================================

import type { ServiceVisualKind } from './services';

export type PortfolioStatus = 'live' | 'in_development' | 'prototype' | 'concept';

export interface PortfolioItem {
  slug: string;
  name: string;
  status: PortfolioStatus;
  category: string;
  filter: 'ai' | 'web' | 'ecommerce' | 'automation' | 'creative';
  summary: string;
  description: string;
  highlights: string[];
  tech: string[];
  services: string[];
  visual: ServiceVisualKind;
  link?: { label: string; href: string };
}

export const STATUS_LABEL: Record<PortfolioStatus, string> = {
  live: 'Live project',
  in_development: 'In development',
  prototype: 'Prototype',
  concept: 'Studio concept',
};

export const PORTFOLIO: PortfolioItem[] = [
  {
    slug: 'ecommerce-growth-ai',
    name: 'E-Commerce Growth AI',
    status: 'in_development',
    category: 'Multi-agent system · Ecommerce',
    filter: 'ecommerce',
    summary: 'A multi-agent growth system for ecommerce research, listings, SEO, marketing planning and opportunity analysis.',
    description:
      'Our flagship in-house system, currently in development. Specialised agents cover market and product research, listing and SEO optimisation, marketing planning and advertising analysis — coordinated under strict human approval controls.',
    highlights: ['Specialised agents coordinated by an orchestrator', 'Human approval before any action', 'Grounded in real store and market data'],
    tech: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Multi-agent graph', 'Vector search'],
    services: ['ecommerce-ai', 'ai-agents', 'data-intelligence'],
    visual: 'ecommerce',
    link: { label: 'Explore Ecommerce AI services', href: '/services/ecommerce-ai' },
  },
  {
    slug: 'cafebot',
    name: 'CafeBot',
    status: 'in_development',
    category: 'AI agent · Restaurants & cafés',
    filter: 'ai',
    summary: 'An AI assistant for cafés and restaurants — menu guidance, opening hours, dietary questions and reservation support.',
    description:
      'CafeBot is an AI assistant designed for hospitality. It answers questions about menus, dietary options and opening hours, and prepares reservation requests for staff to approve — keeping management in control of anything that matters.',
    highlights: ['Menu and dietary guidance from approved content', 'Reservation requests routed for staff approval', 'Manager override and review controls'],
    tech: ['TypeScript', 'React', 'Node.js', 'LLM retrieval'],
    services: ['ai-agents'],
    visual: 'agents',
    link: { label: 'Enquire about a similar build', href: '/contact?services=ai-agents' },
  },
  {
    slug: 'orbit-3d-launch',
    name: 'Orbit — 3D Product Launch',
    status: 'concept',
    category: '3D website experience',
    filter: 'web',
    summary: 'A scroll-driven 3D product reveal with layered depth, ambient lighting and a conversion-focused pre-order flow.',
    description:
      'A studio concept exploring how real-time 3D can support a product launch without hurting performance: lazy-loaded scenes, static fallbacks for low-power devices and a clean, accessible pre-order journey.',
    highlights: ['Real-time WebGL with performance fallbacks', 'Scroll-triggered storytelling', 'Responsive layout adapted for mobile'],
    tech: ['React', 'Three.js', 'TypeScript', 'Tailwind CSS'],
    services: ['web-3d-development'],
    visual: 'web',
  },
  {
    slug: 'flowline-automation',
    name: 'Flowline — Lead Routing',
    status: 'concept',
    category: 'Automation system',
    filter: 'automation',
    summary: 'Website enquiries qualified, enriched and routed into a CRM with a human review step for high-value leads.',
    description:
      'A studio concept showing an end-to-end lead workflow: form capture, AI-assisted qualification, CRM record creation, owner assignment and follow-up reminders — with approval gates on anything customer-facing.',
    highlights: ['Form → qualification → CRM → follow-up', 'Approval gates on outbound messages', 'Pipeline visibility dashboard'],
    tech: ['Node.js', 'PostgreSQL', 'Webhooks', 'LLM classification'],
    services: ['business-automation', 'lead-generation'],
    visual: 'automation',
  },
  {
    slug: 'pulse-dashboard',
    name: 'Pulse — Operations Dashboard',
    status: 'concept',
    category: 'Business intelligence',
    filter: 'automation',
    summary: 'A unified KPI dashboard combining sales, marketing and support data with AI-generated weekly summaries.',
    description:
      'A studio concept for a single source of truth: connected data sources, clear KPI views, trend detection and plain-language summaries that point out what changed and why it might matter.',
    highlights: ['Connected data sources', 'KPI and trend views', 'Plain-language AI summaries'],
    tech: ['React', 'TypeScript', 'PostgreSQL', 'Charting'],
    services: ['data-intelligence', 'custom-engineering'],
    visual: 'data',
  },
  {
    slug: 'reel-lab',
    name: 'Reel Lab — AI Product Ads',
    status: 'concept',
    category: 'AI video · Social',
    filter: 'creative',
    summary: 'A short-form ad series pairing AI-generated scenes with motion graphics, voiceover and platform-specific cuts.',
    description:
      'A studio concept demonstrating an AI-assisted video pipeline: script, storyboard, generated scenes, motion design, voiceover and exports for Reels, TikTok and YouTube Shorts.',
    highlights: ['Script to storyboard to final cut', 'Platform-specific aspect ratios', 'Consistent brand system'],
    tech: ['AI video generation', 'Motion graphics', 'AI voiceover'],
    services: ['ai-video', 'ai-marketing'],
    visual: 'video',
  },
];
