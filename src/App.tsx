/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { SiteBackdrop } from './components/ui/SiteBackdrop';
import { CustomCursor } from './components/ui/CustomCursor';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { PageViewTracker } from './components/PageViewTracker';
import { ToastNotification } from './components/Modals';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { lazyPage, type PreloadablePage } from './lib/lazyPage';

// Route-level code splitting: only the homepage ships in the main bundle.
// lazyPage() pages can be preloaded, so a direct visit renders the page
// straight away instead of flashing a loading spinner (see preloadRoute).
const ServicesPage = lazyPage(() => import('./pages/ServicesPage'), 'ServicesPage');
const ServiceDetailPage = lazyPage(() => import('./pages/ServiceDetailPage'), 'ServiceDetailPage');
const IndustriesPage = lazyPage(() => import('./pages/IndustriesPage'), 'IndustriesPage');
const ProjectsPage = lazyPage(() => import('./pages/ProjectsPage'), 'ProjectsPage');
const HowItWorksPage = lazyPage(() => import('./pages/HowItWorksPage'), 'HowItWorksPage');
const PricingPage = lazyPage(() => import('./pages/PricingPage'), 'PricingPage');
const FaqPage = lazyPage(() => import('./pages/FaqPage'), 'FaqPage');
const ContactPage = lazyPage(() => import('./pages/ContactPage'), 'ContactPage');
const PrivacyPage = lazyPage(() => import('./pages/LegalPages'), 'PrivacyPage');
const TermsPage = lazyPage(() => import('./pages/LegalPages'), 'TermsPage');
const SolutionsPage = lazyPage(() => import('./pages/SolutionsPage'), 'SolutionsPage');
const AdminPage = lazyPage(() => import('./pages/AdminPage'), 'AdminPage');
const UKPage = lazyPage(() => import('./pages/UKPage'), 'UKPage');
const USPage = lazyPage(() => import('./pages/USPage'), 'USPage');
const PKPage = lazyPage(() => import('./pages/PKPage'), 'PKPage');
const AboutPage = lazyPage(() => import('./pages/AboutPage'), 'AboutPage');
const BlogIndexPage = lazyPage(() => import('./pages/BlogPages'), 'BlogIndexPage');
const BlogPostPage = lazyPage(() => import('./pages/BlogPages'), 'BlogPostPage');
const DemoPage = lazyPage(() => import('./pages/DemoPage'), 'DemoPage');

// Retired pages from the earlier SaaS-style site (/platform, /features,
// /resources, /get-started, /login). They described a product and figures
// that do not match the agency, so each now redirects to the page that
// actually covers it; the server sends the same 301s (serve-static.js).
// The page files are kept in src/pages for reference but are not routed.
const RETIRED_REDIRECTS: Record<string, string> = {
  '/platform': '/services',
  '/features': '/services',
  '/resources': '/faq',
  '/get-started': '/contact',
  '/login': '/admin',
};

const ROUTE_PAGES: [RegExp, PreloadablePage][] = [
  [/^\/services\/?$/, ServicesPage],
  [/^\/(ai-agents|web-development|services\/[^/]+)\/?$/, ServiceDetailPage],
  [/^\/industries\/?$/, IndustriesPage],
  [/^\/projects\/?$/, ProjectsPage],
  [/^\/how-it-works\/?$/, HowItWorksPage],
  [/^\/pricing\/?$/, PricingPage],
  [/^\/faq\/?$/, FaqPage],
  [/^\/contact\/?$/, ContactPage],
  [/^\/privacy\/?$/, PrivacyPage],
  [/^\/terms\/?$/, TermsPage],
  [/^\/solutions\/?$/, SolutionsPage],
  [/^\/admin\/?$/, AdminPage],
  [/^\/uk\/?$/, UKPage],
  [/^\/us\/?$/, USPage],
  [/^\/pk\/?$/, PKPage],
  [/^\/about\/?$/, AboutPage],
  [/^\/blog\/?$/, BlogIndexPage],
  [/^\/blog\/[^/]+\/?$/, BlogPostPage],
  [/^\/demo\/[^/]+\/?$/, DemoPage],
];

/** Load the code for the page at `pathname` before the first render. */
export function preloadRoute(pathname: string): Promise<unknown> {
  const match = ROUTE_PAGES.find(([re]) => re.test(pathname));
  return match ? match[1].preload().catch(() => undefined) : Promise.resolve();
}

// The chat assistant is not needed for first paint: load it once the browser is idle.
const ChatWidget = lazy(() => import('./components/ChatWidget'));
function useIdle(delay = 2500) {
  const [ready, setReady] = useState(false);
  React.useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number };
    const t = window.setTimeout(() => (w.requestIdleCallback ? w.requestIdleCallback(() => setReady(true), { timeout: 2000 }) : setReady(true)), delay);
    return () => window.clearTimeout(t);
  }, [delay]);
  return ready;
}

const PageFallback = () => (
  <div className="min-h-[70vh] grid place-items-center" role="status" aria-label="Loading page">
    <span className="h-10 w-10 rounded-full border-2 border-white/10 border-t-orange-500 animate-spin" />
  </div>
);

export default function App() {
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const chatReady = useIdle();

  return (
    <BrowserRouter>
      <ScrollToTop />
      <PageViewTracker />
      <div className="min-h-screen bg-[var(--color-ink)] text-[var(--color-ivory)] font-sans selection:bg-orange-500 selection:text-white flex flex-col">
        <SiteBackdrop />
        <CustomCursor />
        <Navbar />

        <main id="main-content" className="relative z-[1] flex-grow" tabIndex={-1}>
          <Suspense fallback={<PageFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              {/* Canonical URLs for these two services are the established routes */}
              <Route path="/services/ai-agents" element={<Navigate to="/ai-agents" replace />} />
              <Route path="/services/web-3d-development" element={<Navigate to="/web-development" replace />} />
              <Route path="/services/:slug" element={<ServiceDetailPage />} />
              <Route path="/ai-agents" element={<ServiceDetailPage slug="ai-agents" />} />
              <Route path="/web-development" element={<ServiceDetailPage slug="web-3d-development" />} />
              <Route path="/industries" element={<IndustriesPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/how-it-works" element={<HowItWorksPage />} />
              <Route path="/process" element={<Navigate to="/how-it-works" replace />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogIndexPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/uk" element={<UKPage />} />
              <Route path="/us" element={<USPage />} />
              <Route path="/pk" element={<PKPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/demo/:slug" element={<DemoPage />} />
              <Route path="/platform" element={<Navigate to={RETIRED_REDIRECTS['/platform']} replace />} />
              <Route path="/features" element={<Navigate to={RETIRED_REDIRECTS['/features']} replace />} />
              <Route path="/resources" element={<Navigate to={RETIRED_REDIRECTS['/resources']} replace />} />
              <Route path="/get-started" element={<Navigate to={RETIRED_REDIRECTS['/get-started']} replace />} />
              <Route path="/login" element={<Navigate to={RETIRED_REDIRECTS['/login']} replace />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />

        <ToastNotification message={toastMessage} onClose={() => setToastMessage(null)} />

        {chatReady && (
          <Suspense fallback={null}>
            <ChatWidget />
          </Suspense>
        )}
      </div>
    </BrowserRouter>
  );
}
