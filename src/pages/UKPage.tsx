import React from 'react';
import { Link } from 'react-router-dom';
import {
  Globe,
  CalendarCheck,
  ClipboardCheck,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { usePageMetadata, REGIONAL_ALTERNATES } from '../hooks/usePageMetadata';
import { PageVideo } from '../components/ui/PageVideo';

export const UKPage: React.FC = () => {
  usePageMetadata({
    title: "AI Automation Agency UK | AI Agents for Small Business | AIAUTOMY",
    description:
      "UK AI automation agency building AI agents that answer enquiries 24/7, qualify leads and book appointments for small businesses. Book a free demo.",
    alternates: REGIONAL_ALTERNATES,
  });

  const ukVerticals = [
    {
      id: "agents",
      title: "What our AI agents do for UK businesses",
      icon: MessageCircle,
      badge: "AI Agents",
      summary: "",
      benefits: ["AI receptionist: answers website and chat enquiries 24/7, even after hours.", "Lead qualification: asks the right questions and sends you only serious leads.", "Appointment booking: books, moves and reminds customers about appointments.", "Follow-ups: sends polite follow-ups so no lead is forgotten."],
      serviceLink: "/contact?service=custom_ai_agent",
      ctaText: "Discuss an AI Agent",
    },
    {
      id: "automation",
      title: "Business automation that saves hours every week",
      icon: Sparkles,
      badge: "Automation",
      summary: "We connect your email, forms, spreadsheets and CRM so repeat jobs run on their own: quotes, reminders, reports and data entry.",
      benefits: [] as string[],
      serviceLink: "/contact?service=ai_automation",
      ctaText: "Discuss Automation",
    },
  ];

  const whyUs = ["Free discovery call and demo before you spend anything.", "Human approval built in for high-impact actions.", "You own the code and your data stays private.", "We usually reply within one business day."];

  const howItWorks = [
    { id: "discovery", title: "1. Free discovery call", icon: CalendarCheck, text: "We find where time and leads are lost." },
    { id: "build", title: "2. Build and test", icon: ClipboardCheck, text: "We build your agent and you test it before launch." },
    { id: "launch", title: "3. Launch and support", icon: CheckCircle2, text: "We go live and keep improving it." },
  ];

  const faqs = [
    { q: "How much does an AI agent cost?", a: "It depends on what it needs to do. See our Pricing page or ask for a free quote." },
    { q: "Do you work with UK businesses remotely?", a: "Yes. We're a UK-registered company and we work online with businesses across the UK." },
    { q: "Who owns the agent?", a: "You do. The code and the data are yours." },
  ];

  return (
    <div className="pt-24 pb-20 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'United Kingdom' }]} />
        <PageVideo name="page-uk" label="Big Ben and the Houses of Parliament in London on a sunny day" caption="UK-registered company (NAEEMASSTYLE LTD), team based in Pakistan, working with UK businesses remotely" className="mt-2 mb-12" />
        {/* Header */}
        <div className="pt-4 pb-14 text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs">
            <Globe className="w-4 h-4 text-orange-400" />
            <span className="font-mono text-orange-400 uppercase tracking-wider">United Kingdom</span>
            <span className="text-slate-600">|</span>
            <span>AI Agents · Business Automation</span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            AI Automation Agency for <span className="text-orange-500">UK Small Businesses</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            {"We build AI agents and business automation that answer your customers day and night, qualify leads and book appointments, so your team can focus on the work that pays. Every agent follows your rules, and anything important waits for human approval."}
          </p>
        </div>
        {/* What we do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          {ukVerticals.map((sol) => {
            const IconComp = sol.icon;
            return (
              <div
                key={sol.id}
                className="p-6 sm:p-7 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/10 border border-orange-500/20 text-orange-400 flex items-center justify-center">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-semibold bg-slate-950 border border-slate-800 text-orange-400 uppercase tracking-wider">
                      {sol.badge}
                    </span>
                  </div>
                  <div>
                    <h2 className="text-lg font-bold text-white">{sol.title}</h2>
                    {sol.summary && <p className="text-xs text-slate-300 mt-2 leading-relaxed">{sol.summary}</p>}
                  </div>
                  {sol.benefits.length > 0 && (
                    <div className="pt-2 border-t border-slate-800/80 space-y-2">
                      {sol.benefits.map((ben, bIdx) => (
                        <div key={bIdx} className="flex items-start gap-2 text-xs text-slate-400">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{ben}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <div className="pt-3 border-t border-slate-800">
                  <Link
                    to={sol.serviceLink}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-950 hover:bg-orange-500/10 border border-slate-800 text-orange-400 hover:text-orange-300 text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <span>{sol.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
        {/* Who we work with */}
        <div className="mt-14 p-8 rounded-2xl bg-slate-900 border border-slate-800 text-left space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-white">Who we work with in the UK</h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{"Clinics and dental practices, property and letting agents, cafes and restaurants, accountants and other professional services, and local trades."}</p>
          </div>
        </div>
        {/* Why us */}
        <div className="mt-14 p-8 rounded-2xl bg-slate-900 border border-slate-800 text-left space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-white">Why choose AIAUTOMY as your AI agency in the UK</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {whyUs.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
        {/* How it works */}
        <div className="mt-14 p-8 rounded-2xl bg-slate-900 border border-slate-800 text-left space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-white">How it works</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs">
            {howItWorks.map((step) => {
              const IconComp = step.icon;
              return (
                <div key={step.id} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                  <div className="flex items-center gap-2 text-white font-bold">
                    <IconComp className="w-4 h-4 text-orange-400" />
                    <span>{step.title}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed">{step.text}</p>
                </div>
              );
            })}
          </div>
        </div>
        {/* FAQ */}
        <div className="mt-14 p-8 rounded-2xl bg-slate-900 border border-slate-800 text-left space-y-6">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-white">FAQ</h2>
          </div>
          <div className="space-y-3 pt-2">
            {faqs.map((f, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1.5">
                <h3 className="text-sm font-bold text-white">{f.q}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </div>
        {/* CTA */}
        <div className="pt-14 pb-4 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs">
            <Sparkles className="w-4 h-4 text-orange-400" />
            <span className="font-mono text-orange-400 uppercase tracking-wider">Free Demo</span>
          </div>
          <h2 className="text-2xl font-bold text-white">Claim your free AI agent demo</h2>
          <p className="text-sm text-slate-300 max-w-xl mx-auto">Offer ends 31 January 2027.</p>
          <div className="pt-2 flex flex-wrap justify-center gap-3">
            <Link
              to="/contact?service=custom_ai_agent"
              className="px-8 py-3.5 rounded-xl bg-orange-500 hover:bg-orange-600 font-bold text-sm text-white shadow-lg flex items-center gap-2 transition-colors"
            >
              <span>Get my free demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href="mailto:aiautomys@gmail.com"
              className="px-8 py-3.5 rounded-xl border border-slate-700 hover:border-orange-500/50 hover:bg-orange-500/10 font-bold text-sm text-white flex items-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Email Us</span>
            </a>
          </div>
          <p className="text-xs text-slate-400 max-w-md mx-auto">
            Prefer to chat first? Use the chat assistant on this page — we reply personally.
          </p>
        </div>
      </div>
    </div>
  );
};
