import React from 'react';
import { Link } from 'react-router-dom';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { PageHero } from '../components/ui/PageHero';
import { SITE } from '../data/site';

// NOTE FOR SITE OWNER: these pages describe how the website currently works
// (what the code collects). They are a plain-language starting point, not
// legal advice — please review them, ideally with a qualified adviser, and
// update the "Last updated" date whenever you change them.
const LAST_UPDATED = '25 December 2026';

const Prose: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <section className="pb-28">
    <div className="container-x">
      <div className="max-w-3xl space-y-10 text-[var(--color-ivory-dim)] leading-relaxed [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-[var(--color-ivory)] [&_h2]:mb-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-orange-300 [&_a]:underline [&_a]:underline-offset-4">
        {children}
      </div>
    </div>
  </section>
);

export const PrivacyPage: React.FC = () => {
  usePageMetadata({ title: 'Privacy Policy | AIAUTOMY', description: 'How AIAUTOMY collects, uses and protects information submitted through this website.' });
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ label: 'Privacy Policy' }]} title="Privacy Policy" intro={`Last updated: ${LAST_UPDATED}`} />
      <Prose>
        <div>
          <h2>Who we are</h2>
          <p>This website is operated by AIAUTOMY, a trading name of {SITE.company.legalName}, a company registered in {SITE.company.jurisdiction} (company number {SITE.company.number}), registered office {SITE.company.registeredOffice}. {SITE.company.legalName} is the data controller for information collected through this website. For any privacy question or request, contact us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        </div>
        <div>
          <h2>Information we collect</h2>
          <ul>
            <li><strong>Project inquiries:</strong> the details you enter in our inquiry form — such as your name, business email, company, website, country, services of interest, budget range, timeline, project description and how you found us.</li>
            <li><strong>Newsletter:</strong> your email address and the page you subscribed from, if you sign up.</li>
            <li><strong>Website assistant:</strong> messages you type into the chat assistant, which are processed to generate a reply.</li>
            <li><strong>Page views:</strong> a cookieless count of which pages are visited and the referring website. We do not store raw IP addresses or set tracking cookies for this.</li>
          </ul>
        </div>
        <div>
          <h2>How we use it</h2>
          <ul>
            <li>To respond to your inquiry and prepare proposals.</li>
            <li>To send updates you have subscribed to (you can unsubscribe at any time by emailing us).</li>
            <li>To understand which pages are useful and improve the website.</li>
          </ul>
          <p className="mt-3">We do not sell your personal information.</p>
        </div>
        <div>
          <h2>Service providers</h2>
          <p>We use trusted providers to run the website, such as hosting and database infrastructure and AI model providers that process chat assistant messages. They process data only to provide their services to us.</p>
        </div>
        <div>
          <h2>Retention & your rights</h2>
          <p>We keep inquiry information for as long as needed to respond and manage any resulting project. Depending on where you live, you may have rights to access, correct or delete your information. Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> to make a request.</p>
        </div>
        <div>
          <h2>Security</h2>
          <p>Information is sent over encrypted connections (HTTPS) and access to stored inquiries is restricted to authorised administrators.</p>
        </div>
        <div>
          <h2>Changes</h2>
          <p>We may update this policy from time to time. The latest version will always be on this page.</p>
        </div>
      </Prose>
    </>
  );
};

export const TermsPage: React.FC = () => {
  usePageMetadata({ title: 'Terms of Use | AIAUTOMY', description: 'Terms of use for the AIAUTOMY website, including information about demos, studio concepts, the AI website assistant and project agreements.' });
  return (
    <>
      <PageHero eyebrow="Legal" crumbs={[{ label: 'Terms' }]} title="Terms of Use" intro={`Last updated: ${LAST_UPDATED}`} />
      <Prose>
        <div>
          <h2>Using this website</h2>
          <p>By using this website you agree to use it lawfully and not to interfere with its operation or security.</p>
        </div>
        <div>
          <h2>Information on this site</h2>
          <p>Content on this site is provided for general information about our services. Starting prices are indicative; project scope, deliverables and price are confirmed in a written proposal before work begins.</p>
        </div>
        <div>
          <h2>Demos and concepts</h2>
          <p>Interactive demos on this site are simulations that illustrate how systems can behave. Projects labelled “Studio concept” demonstrate capabilities and are not client work.</p>
        </div>
        <div>
          <h2>Website assistant</h2>
          <p>The chat assistant uses AI to answer questions about our services and may occasionally be inaccurate. It does not create commitments — please confirm important details with us directly.</p>
        </div>
        <div>
          <h2>Projects</h2>
          <p>Client projects are governed by the proposal or agreement for that project, which sets out scope, payment terms and ownership of deliverables.</p>
        </div>
        <div>
          <h2>Intellectual property</h2>
          <p>Unless stated otherwise, the content and design of this website belong to AIAUTOMY, a trading name of {SITE.company.legalName} (company number {SITE.company.number}, registered in {SITE.company.jurisdiction}; registered office {SITE.company.registeredOffice}).</p>
        </div>
        <div>
          <h2>Governing law</h2>
          <p>These terms are governed by the laws of England and Wales.</p>
        </div>
        <div>
          <h2>Contact</h2>
          <p>Questions about these terms? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or <Link to="/contact">start a conversation</Link>.</p>
        </div>
      </Prose>
    </>
  );
};
