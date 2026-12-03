/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { PageViewTracker } from './components/PageViewTracker';
import { ToastNotification } from './components/Modals';
import { HomePage } from './pages/HomePage';

// Route-level code splitting: only the homepage ships in the main bundle.
const named = <T extends Record<string, unknown>>(loader: () => Promise<T>, key: keyof T) =>
  lazy(() => loader().then((m) => ({ default: m[key] as React.ComponentType<any> })));

const ServicesPage = named(() => import('./pages/ServicesPage'), 'ServicesPage');
const ServiceDetailPage = named(() => import('./pages/ServiceDetailPage'), 'ServiceDetailPage');
const IndustriesPage = named(() => import('./pages/IndustriesPage'), 'IndustriesPage');
const ProjectsPage = named(() => import('./pages/ProjectsPage'), 'ProjectsPage');
const HowItWorksPage = named(() => import('./pages/HowItWorksPage'), 'HowItWorksPage');
const PricingPage = named(() => import('./pages/PricingPage'), 'PricingPage');
const FaqPage = named(() => import('./pages/FaqPage'), 'FaqPage');
const ContactPage = named(() => import('./pages/ContactPage'), 'ContactPage');
const PrivacyPage = named(() => import('./pages/LegalPages'), 'PrivacyPage');
const TermsPage = named(() => import('./pages/LegalPages'), 'TermsPage');
// Existing pages, preserved
const PlatformPage = named(() => import('./pages/PlatformPage'), 'PlatformPage');
const SolutionsPage = named(() => import('./pages/SolutionsPage'), 'SolutionsPage');
const FeaturesPage = named(() => import('./pages/FeaturesPage'), 'FeaturesPage');
const ResourcesPage = named(() => import('./pages/ResourcesPage'), 'ResourcesPage');
const LoginPage = named(() => import('./pages/LoginPage'), 'LoginPage');
const GetStartedPage = named(() => import('./pages/GetStartedPage'), 'GetStartedPage');
const AdminPage = named(() => import('./pages/AdminPage'), 'AdminPage');
const UKPage = named(() => import('./pages/UKPage'), 'UKPage');
const USPage = named(() => import('./pages/USPage'), 'USPage');
const PKPage = named(() => import('./pages/PKPage'), 'PKPage');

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
        <Navbar />

        <main id="main-content" className="flex-grow" tabIndex={-1}>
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
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPage />} />
              <Route path="/terms" element={<TermsPage />} />
              <Route path="/platform" element={<PlatformPage />} />
              <Route path="/solutions" element={<SolutionsPage />} />
              <Route path="/features" element={<FeaturesPage />} />
              <Route path="/uk" element={<UKPage />} />
              <Route path="/us" element={<USPage />} />
              <Route path="/pk" element={<PKPage />} />
              <Route path="/resources" element={<ResourcesPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/get-started" element={<GetStartedPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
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
