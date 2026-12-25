import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { subscribeNewsletter } from '../lib/api';
import { SERVICES, serviceHref } from '../data/services';
import { INDUSTRIES, SITE } from '../data/site';
import { Logo } from './Navbar';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [subscribeStatus, setSubscribeStatus] = useState<{ success?: boolean; message?: string } | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setIsSubscribing(true);
    setSubscribeStatus(null);
    try {
      const res = await subscribeNewsletter(newsletterEmail, 'footer');
      setSubscribeStatus({ success: res.success, message: res.message });
      if (res.success) setNewsletterEmail('');
    } catch {
      setSubscribeStatus({ success: false, message: 'Subscription failed. Please try again.' });
    } finally {
      setIsSubscribing(false);
    }
  };

  const linkCls = 'text-[var(--color-ivory-dim)] hover:text-white transition-colors';
  const headCls = 'font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--color-ivory)] mb-5';

  return (
    <footer id="main-footer" className="relative z-[1] border-t border-white/[0.06] text-sm overflow-hidden">
      <div aria-hidden className="absolute -top-40 left-1/2 -translate-x-1/2 h-80 w-[900px] rounded-full bg-[radial-gradient(ellipse,rgba(40,80,190,0.12),transparent_70%)]" />

      <div className="container-x relative pt-20 pb-10">
        {/* Brand row */}
        <div className="grid lg:grid-cols-12 gap-12 pb-14 border-b border-white/[0.06]">
          <div className="lg:col-span-5 space-y-6">
            <Link to="/" aria-label="AIAUTOMY home">
              <Logo />
            </Link>
            <p className="font-display text-2xl md:text-3xl leading-tight text-[var(--color-ivory)] max-w-md">
              Intelligent digital experiences. <span className="serif-accent text-orange-400">Engineered for growth.</span>
            </p>
            <p className="text-[var(--color-ivory-dim)] max-w-md leading-relaxed">{SITE.statement}</p>
            <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 font-mono text-orange-300 hover:text-orange-200">
              {SITE.email} <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>

          <div className="lg:col-span-7 lg:pl-10">
            <p className={headCls}>Studio notes</p>
            <p className="text-[var(--color-ivory-dim)] mb-4 max-w-md">Occasional updates on AI agents, web experiences and automation. No spam.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-lg">
              <label htmlFor="footer-newsletter" className="sr-only">Email address</label>
              <input
                id="footer-newsletter"
                type="email"
                required
                placeholder="you@company.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="field !rounded-full flex-1"
              />
              <button type="submit" disabled={isSubscribing} className="btn-primary !py-3 disabled:opacity-60">
                {isSubscribing ? 'Subscribing…' : 'Subscribe'} <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {subscribeStatus && (
              <p role="status" className={`mt-3 text-xs flex items-center gap-1.5 ${subscribeStatus.success ? 'text-emerald-400' : 'text-rose-400'}`}>
                {subscribeStatus.success ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertCircle className="w-3.5 h-3.5" />}
                {subscribeStatus.message}
              </p>
            )}
          </div>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 py-14">
          <div className="col-span-2 md:col-span-2">
            <p className={headCls}>Services</p>
            <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link to={serviceHref(s)} className={linkCls}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className={headCls}>Solutions</p>
            <ul className="space-y-2.5">
              <li><Link to="/solutions?goal=leads" className={linkCls}>Get more leads</Link></li>
              <li><Link to="/solutions?goal=support" className={linkCls}>Improve support</Link></li>
              <li><Link to="/solutions?goal=website" className={linkCls}>Launch a website</Link></li>
              <li><Link to="/solutions?goal=automate" className={linkCls}>Automate work</Link></li>
              <li><Link to="/solutions?goal=ecommerce" className={linkCls}>Ecommerce operations</Link></li>
              <li><Link to="/solutions?goal=system" className={linkCls}>Custom business system</Link></li>
              <li><Link to="/uk" className={linkCls}>UK businesses</Link></li>
              <li><Link to="/us" className={linkCls}>US businesses</Link></li>
              <li><Link to="/pk" className={linkCls}>Pakistan businesses</Link></li>
            </ul>
          </div>
          <div>
            <p className={headCls}>Industries</p>
            <ul className="space-y-2.5">
              {INDUSTRIES.slice(0, 7).map((i) => (
                <li key={i.slug}>
                  <Link to={`/industries#${i.slug}`} className={linkCls}>{i.name}</Link>
                </li>
              ))}
              <li><Link to="/industries" className="text-orange-300 hover:text-orange-200">All industries</Link></li>
            </ul>
          </div>
          <div>
            <p className={headCls}>Studio</p>
            <ul className="space-y-2.5">
              <li><Link to="/about" className={linkCls}>About us</Link></li>
              <li><Link to="/projects" className={linkCls}>Projects</Link></li>
              <li><Link to="/how-it-works" className={linkCls}>Process</Link></li>
              <li><Link to="/how-it-works#security" className={linkCls}>Security &amp; oversight</Link></li>
              <li><Link to="/pricing" className={linkCls}>Pricing &amp; scoping</Link></li>
              <li><Link to="/faq" className={linkCls}>FAQ</Link></li>
              <li><Link to="/blog" className={linkCls}>Blog</Link></li>
              <li><Link to="/contact" className="text-orange-300 hover:text-orange-200 font-semibold">Start a project</Link></li>
              {SITE.socials.map((s) => (
                <li key={s.href}><a href={s.href} target="_blank" rel="noopener noreferrer" className={linkCls}>{s.label}</a></li>
              ))}
            </ul>
          </div>
        </div>

        {/* Giant wordmark */}
        <div aria-hidden className="select-none font-display font-semibold text-[clamp(4rem,17vw,15rem)] leading-[0.8] tracking-[-0.05em] text-transparent bg-clip-text bg-gradient-to-b from-white/[0.09] to-white/0">
          AIAUTOMY
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.06] flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-[var(--color-ivory-dim)]">
          <p>© {new Date().getFullYear()} AIAUTOMY, a trading name of {SITE.company.legalName} (company no. {SITE.company.number}, England and Wales). Registered office: {SITE.company.registeredOffice}. Team based in {SITE.basedIn}. All rights reserved.</p>
          <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <li><Link to="/privacy" className={linkCls}>Privacy Policy</Link></li>
            <li><Link to="/terms" className={linkCls}>Terms</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
