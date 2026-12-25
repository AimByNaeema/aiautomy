// ============================================================================
// Portfolio — honest labelling matters here.
//
//   live           → shipped work that is running today
//   past           → our own finished work that is no longer running
//   in_use         → our own tools running in our own business
//   in_development → real AIAUTOMY projects currently being built
//   concept        → studio concepts that demonstrate capabilities; NOT client work
//
// Never add clients, testimonials, metrics or results that are not real.
// ============================================================================

import type { ServiceVisualKind } from './services';

export type PortfolioStatus = 'live' | 'past' | 'in_use' | 'in_development' | 'prototype' | 'concept';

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
  /** Internal route, or a full https:// URL that opens in a new tab. */
  link?: { label: string; href: string };
}

export const STATUS_LABEL: Record<PortfolioStatus, string> = {
  live: 'Live project',
  past: 'Past project',
  in_use: 'In use',
  in_development: 'In development',
  prototype: 'Prototype',
  concept: 'Studio concept',
};

export const PORTFOLIO: PortfolioItem[] = [
  {
    slug: 'digital-studio-by-naeema',
    name: 'Digital Studio By Naeema',
    status: 'past',
    category: 'Ecommerce store · Our own business (closed)',
    filter: 'ecommerce',
    summary: 'Our former online store, which sold SVG, PNG, DXF and EPS design bundles and editable Canva invitations for makers. Closed in December 2026.',
    description:
      'Digital Studio By Naeema was an online store we built and ran ourselves on Shopify. It sold digital design bundles for Cricut, Silhouette and sublimation makers, plus editable Canva invitation templates, with secure checkout and instant downloads. We handled the theme, product listings, collections, free-design downloads and on-page SEO — the same work we offer to clients. We closed the store in December 2026 to focus on AIAUTOMY.',
    highlights: ['Our own Shopify store with instant digital downloads', 'Custom theme, collections and product listings', 'On-page SEO and free-design downloads'],
    tech: ['Shopify', 'Liquid', 'Canva', 'On-page SEO'],
    services: ['ecommerce-ai', 'web-3d-development', 'ai-seo'],
    visual: 'ecommerce',
    link: { label: 'Ask about a store like this', href: '/contact?services=ecommerce-ai' },
  },
  {
    slug: 'relay-social-agent',
    name: 'Relay — Social Media AI Agent',
    status: 'in_use',
    category: 'AI agent · Social media',
    filter: 'ai',
    summary: 'Our own social media agent. It ran the posts for our former store and now prepares short video drafts for our own social accounts.',
    description:
      'Relay is a social media AI agent we built for our own business. It prepared posts, product images and short template-based videos for Digital Studio By Naeema, our former store, and published them on a schedule to Facebook, Instagram, Pinterest and YouTube Shorts, in each platform’s own format. It only posted products that were live in the store, added a watermark to product images where we wanted one, and never repeated the same product post on a platform. Today it prepares short video drafts for AIAUTOMY’s own social accounts, which we review before anything is posted.',
    highlights: ['Facebook, Instagram, Pinterest and YouTube Shorts', 'Drafts reviewed before anything is posted', 'Platform-specific formats and watermarks'],
    tech: ['Node.js', 'PostgreSQL', 'LLM APIs', 'Social platform APIs'],
    services: ['ai-agents', 'ai-marketing', 'ai-video'],
    visual: 'video',
    link: { label: 'Ask about a social media agent', href: '/contact?services=ai-agents' },
  },
  {
    slug: 'ecommerce-growth-ai',
    name: 'E-Commerce Growth AI',
    status: 'in_development',
    category: 'AI agent · Ecommerce',
    filter: 'ecommerce',
    summary: 'An ecommerce growth agent for product research, SEO, listings and marketing planning across online marketplaces.',
    description:
      'Our in-house ecommerce agent, currently in development and being built first for our own store. One agent covers product and keyword research, listing and SEO optimisation and marketing planning, and connects to Shopify, Etsy, Amazon and eBay through separate platform adapters. Any change to a store needs human approval first.',
    highlights: ['One agent with research, SEO and listing skills', 'Adapters for Shopify, Etsy, Amazon and eBay', 'Human approval before any store change'],
    tech: ['Node.js', 'Express', 'LLM APIs', 'Platform adapters'],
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
];
