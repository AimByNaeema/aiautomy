import React, { useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, Check, CheckCircle2, Clock3, Globe2, Loader2, Lock, Mail } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { PageHero } from '../components/ui/PageHero';
import { Reveal } from '../components/ui/Reveal';
import { submitProjectLead, isValidEmail } from '../lib/api';
import { SERVICES } from '../data/services';
import { BUDGET_RANGES, COUNTRIES, REFERRAL_SOURCES, SITE, TIMELINES } from '../data/site';
import type { ServiceInterest } from '../types';

// Older links use ?service=<backend value>; map them to the new service slugs.
const LEGACY_SERVICE_MAP: Record<string, string> = {
  custom_ai_agent: 'ai-agents',
  web_development: 'web-3d-development',
  ecommerce_solution: 'ecommerce-ai',
  ai_automation: 'business-automation',
  custom_digital_solution: 'custom-engineering',
};

type Errors = Partial<Record<'name' | 'email' | 'country' | 'services' | 'budget' | 'timeline' | 'description' | 'website', string>>;

export const ContactPage: React.FC = () => {
  usePageMetadata({
    title: 'Start a Project — Contact AIAUTOMY',
    description:
      'Tell us about your website, AI agent, automation, marketing or ecommerce project. We work with businesses worldwide and reply with clear next steps.',
  });

  const [params] = useSearchParams();
  const initialServices = useMemo(() => {
    const fromList = (params.get('services') || '').split(',').filter((s) => SERVICES.some((x) => x.slug === s));
    const legacy = LEGACY_SERVICE_MAP[params.get('service') || ''];
    return Array.from(new Set([...fromList, ...(legacy ? [legacy] : [])]));
  }, [params]);
  const project = params.get('project');
  const industry = params.get('industry');
  const brief = (params.get('brief') || '').slice(0, 800);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [website, setWebsite] = useState('');
  const [country, setCountry] = useState('');
  const [services, setServices] = useState<string[]>(initialServices);
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [description, setDescription] = useState(brief ? `${brief} ` : project ? `I’m interested in a project similar to ${project}. ` : '');
  const [referral, setReferral] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [serverError, setServerError] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

  const toggleService = (slug: string) => {
    setServices((prev) => (prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]));
    setErrors((e) => ({ ...e, services: undefined }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = 'Please enter your name.';
    if (!isValidEmail(email)) e.email = 'Please enter a valid business email address.';
    if (!country) e.country = 'Please select your country.';
    if (services.length === 0) e.services = 'Select at least one service.';
    if (!budget) e.budget = 'Please choose a budget range.';
    if (!timeline) e.timeline = 'Please choose a timeline.';
    if (description.trim().length < 20) e.description = 'Please describe your project in at least 20 characters.';
    if (description.length > 4000) e.description = 'Please keep the description under 4,000 characters.';
    if (website.trim() && !/^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(website.trim())) e.website = 'Please enter a valid website address.';
    return e;
  };

  const handleSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length > 0) {
      const first = Object.keys(e)[0];
      formRef.current?.querySelector<HTMLElement>(`[data-field="${first}"]`)?.focus();
      return;
    }

    setStatus('submitting');
    setServerError(null);

    const selected = SERVICES.filter((s) => services.includes(s.slug));
    const primary: ServiceInterest = selected[0]?.leadInterest ?? 'other';
    // The backend stores one primary service plus a free-text message. The
    // full structured inquiry is written into the message so nothing is lost
    // and the admin CRM shows every detail.
    const structured = [
      `Services: ${selected.map((s) => s.title).join(', ')}`,
      `Country: ${country}`,
      referral ? `Found us via: ${referral}` : null,
      project ? `Referenced project: ${project}` : null,
      '',
      description.trim(),
    ]
      .filter((l) => l !== null)
      .join('\n');

    try {
      const res = await submitProjectLead({
        full_name: name.trim(),
        email: email.trim(),
        company_name: company.trim() || undefined,
        website_url: website.trim() ? `https://${website.trim().replace(/^https?:\/\//, '')}` : undefined,
        service_interest: primary,
        business_industry: industry || undefined,
        project_budget: budget,
        project_timeline: timeline,
        message: structured,
        source_page: 'contact_page',
        company_fax: honeypot,
      });
      if (res.success) {
        setStatus('success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        setStatus('error');
        setServerError(res.error || 'We could not send your inquiry. Please try again.');
      }
    } catch {
      setStatus('error');
      setServerError('We could not reach the server. Please check your connection and try again.');
    }
  };

  const fieldError = (key: keyof Errors) =>
    errors[key] ? (
      <p id={`err-${key}`} className="mt-1.5 text-xs text-rose-300 flex items-center gap-1.5"><AlertCircle className="w-3.5 h-3.5" />{errors[key]}</p>
    ) : null;

  const label = (htmlFor: string, text: string, optional = false) => (
    <label htmlFor={htmlFor} className="block text-sm font-medium text-[var(--color-ivory)] mb-2">
      {text} {optional ? <span className="text-[var(--color-ivory-dim)] font-normal">(optional)</span> : <span className="text-orange-400" aria-hidden>*</span>}
    </label>
  );

  if (status === 'success') {
    return (
      <PageHero eyebrow="Inquiry received" title={<>Thank you, <span className="serif-accent text-orange-400">{name.split(' ')[0] || 'there'}.</span></>} intro="Your project details have been received. We will review them and reply to your email with clear next steps — usually within one business day.">
        <div className="flex flex-col sm:flex-row gap-3">
          <Link to="/projects" className="btn-ghost">Explore our work</Link>
          <Link to="/" className="btn-primary">Back to home <ArrowRight className="w-4 h-4" /></Link>
        </div>
        <p className="mt-8 text-sm text-[var(--color-ivory-dim)]">Need to add something? Email <a href={`mailto:${SITE.email}`} className="text-orange-300 underline underline-offset-4">{SITE.email}</a>.</p>
      </PageHero>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Start a project"
        crumbs={[{ label: 'Contact' }]}
        title={<>Tell us what you’re <span className="serif-accent text-orange-400">building.</span></>}
        intro="Share a few details and we will reply with practical next steps. It takes about two minutes."
        video={{ name: 'page-contact', label: 'A business owner talking on the phone while working at a laptop' }}
      />

      <section className="pb-28">
        <div className="container-x grid lg:grid-cols-12 gap-8 items-start">
          {/* Side info */}
          <Reveal className="lg:col-span-4 space-y-4 lg:sticky lg:top-28 order-2 lg:order-1">
            <div className="rounded-[24px] surface p-6">
              <Mail className="w-5 h-5 text-orange-400" />
              <p className="mt-4 text-sm text-[var(--color-ivory-dim)]">Prefer email?</p>
              <a href={`mailto:${SITE.email}`} className="font-mono text-[var(--color-ivory)] hover:text-orange-300 break-all">{SITE.email}</a>
            </div>
            <div className="rounded-[24px] surface p-6">
              <Globe2 className="w-5 h-5 text-orange-400" />
              <p className="mt-4 font-semibold text-[var(--color-ivory)]">International by default</p>
              <p className="mt-1.5 text-sm text-[var(--color-ivory-dim)] leading-relaxed">We are based in {SITE.basedIn} and AIAUTOMY is a trading name of {SITE.company.legalName}, a company registered in {SITE.company.jurisdiction}. We work remotely with businesses worldwide and schedule calls at times that suit your time zone. Most communication happens in writing, so nothing gets lost.</p>
            </div>
            <div className="rounded-[24px] surface p-6">
              <Clock3 className="w-5 h-5 text-orange-400" />
              <p className="mt-4 font-semibold text-[var(--color-ivory)]">What happens next</p>
              <ol className="mt-3 space-y-2 text-sm text-[var(--color-ivory-dim)]">
                <li className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400/80" />We review your request</li>
                <li className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400/80" />We reply with questions or a call invite</li>
                <li className="flex items-center gap-2"><span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400/80" />You receive a written proposal</li>
              </ol>
            </div>
            <p className="flex items-start gap-2 text-xs text-[var(--color-ivory-dim)] px-2"><Lock className="w-3.5 h-3.5 mt-0.5 shrink-0" />Your details are sent securely and used only to respond to your inquiry. See our <Link to="/privacy" className="underline underline-offset-2 hover:text-white">Privacy Policy</Link>.</p>
          </Reveal>

          {/* Form */}
          <Reveal className="lg:col-span-8 order-1 lg:order-2">
            <form ref={formRef} onSubmit={handleSubmit} noValidate className="rounded-[28px] surface p-6 md:p-10 space-y-8" aria-describedby="form-required-note">
              <p id="form-required-note" className="text-xs text-[var(--color-ivory-dim)]">Fields marked <span className="text-orange-400">*</span> are required.</p>

              {/* Honeypot — hidden from people and assistive tech */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label htmlFor="company_fax">Company fax</label>
                <input id="company_fax" name="company_fax" type="text" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
              </div>

              <fieldset className="grid sm:grid-cols-2 gap-5">
                <legend className="eyebrow mb-5 col-span-full">About you</legend>
                <div>
                  {label('name', 'Name')}
                  <input id="name" data-field="name" className="field" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined} />
                  {fieldError('name')}
                </div>
                <div>
                  {label('email', 'Business email')}
                  <input id="email" data-field="email" type="email" className="field" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined} />
                  {fieldError('email')}
                </div>
                <div>
                  {label('company', 'Company name', true)}
                  <input id="company" className="field" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
                </div>
                <div>
                  {label('website', 'Website', true)}
                  <input id="website" data-field="website" className="field" inputMode="url" placeholder="yourcompany.com" value={website} onChange={(e) => setWebsite(e.target.value)} aria-invalid={!!errors.website} aria-describedby={errors.website ? 'err-website' : undefined} />
                  {fieldError('website')}
                </div>
                <div className="sm:col-span-2">
                  {label('country', 'Country')}
                  <select id="country" data-field="country" className="field" autoComplete="country-name" value={country} onChange={(e) => setCountry(e.target.value)} aria-invalid={!!errors.country} aria-describedby={errors.country ? 'err-country' : undefined}>
                    <option value="">Select your country</option>
                    {COUNTRIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  {fieldError('country')}
                </div>
              </fieldset>

              <fieldset aria-describedby={errors.services ? 'err-services' : undefined}>
                <legend className="eyebrow mb-2">Services you’re interested in <span className="text-orange-400" aria-hidden>*</span></legend>
                <p className="text-xs text-[var(--color-ivory-dim)] mb-4">Choose all that apply.</p>
                <div className="grid sm:grid-cols-2 gap-2">
                  {SERVICES.map((s, i) => {
                    const on = services.includes(s.slug);
                    return (
                      <label key={s.slug} className={`flex items-center gap-3 rounded-2xl border px-4 py-3 cursor-pointer transition-colors ${on ? 'border-orange-400/50 bg-orange-500/10' : 'border-white/10 hover:border-white/25'}`}>
                        <input type="checkbox" className="sr-only peer" checked={on} onChange={() => toggleService(s.slug)} data-field={i === 0 ? 'services' : undefined} />
                        <span className={`grid place-items-center h-5 w-5 rounded-md border shrink-0 peer-focus-visible:ring-2 peer-focus-visible:ring-orange-400 ${on ? 'bg-orange-500 border-orange-500 text-[#0b0d12]' : 'border-white/25'}`}>{on && <Check className="w-3.5 h-3.5" />}</span>
                        <span className="text-sm text-[var(--color-ivory)]">{s.title}</span>
                      </label>
                    );
                  })}
                </div>
                {fieldError('services')}
              </fieldset>

              <fieldset className="grid sm:grid-cols-2 gap-5">
                <legend className="eyebrow mb-5 col-span-full">Scope</legend>
                <div>
                  {label('budget', 'Project budget range')}
                  <select id="budget" data-field="budget" className="field" value={budget} onChange={(e) => setBudget(e.target.value)} aria-invalid={!!errors.budget} aria-describedby={errors.budget ? 'err-budget' : 'budget-hint'}>
                    <option value="">Select a range</option>
                    {BUDGET_RANGES.map((b) => <option key={b}>{b}</option>)}
                  </select>
                  {errors.budget ? fieldError('budget') : <p id="budget-hint" className="mt-1.5 text-xs text-[var(--color-ivory-dim)]">USD planning range — not a quote.</p>}
                </div>
                <div>
                  {label('timeline', 'Desired timeline')}
                  <select id="timeline" data-field="timeline" className="field" value={timeline} onChange={(e) => setTimeline(e.target.value)} aria-invalid={!!errors.timeline} aria-describedby={errors.timeline ? 'err-timeline' : undefined}>
                    <option value="">Select a timeline</option>
                    {TIMELINES.map((t) => <option key={t}>{t}</option>)}
                  </select>
                  {fieldError('timeline')}
                </div>
                <div className="sm:col-span-2">
                  {label('description', 'Project description')}
                  <textarea id="description" data-field="description" rows={6} className="field resize-y" placeholder="What are you looking to build or improve? Any goals, links or deadlines are helpful." value={description} onChange={(e) => setDescription(e.target.value)} aria-invalid={!!errors.description} aria-describedby={errors.description ? 'err-description' : 'desc-count'} />
                  {errors.description ? fieldError('description') : <p id="desc-count" className="mt-1.5 text-xs text-[var(--color-ivory-dim)] text-right">{description.length} / 4000</p>}
                </div>
                <div className="sm:col-span-2">
                  {label('referral', 'How did you find us?', true)}
                  <select id="referral" className="field" value={referral} onChange={(e) => setReferral(e.target.value)}>
                    <option value="">Select an option</option>
                    {REFERRAL_SOURCES.map((r) => <option key={r}>{r}</option>)}
                  </select>
                </div>
              </fieldset>

              {status === 'error' && serverError && (
                <div role="alert" className="rounded-2xl border border-rose-400/30 bg-rose-500/10 p-4 text-sm text-rose-100 flex gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0 text-rose-300" />
                  <span>{serverError} If the problem continues, email <a href={`mailto:${SITE.email}`} className="underline">{SITE.email}</a> — your details are still in the form.</span>
                </div>
              )}
              {Object.keys(errors).length > 0 && (
                <p role="alert" className="text-sm text-rose-300">Please fix the highlighted fields above.</p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-2">
                <button type="submit" disabled={status === 'submitting'} className="btn-primary !px-8 disabled:opacity-70 disabled:cursor-wait" id="contact-submit">
                  {status === 'submitting' ? (<><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>) : (<>Send inquiry <ArrowRight className="w-4 h-4" /></>)}
                </button>
                <p className="text-xs text-[var(--color-ivory-dim)] flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-orange-400" />No obligation. We never share your details.</p>
              </div>
            </form>
          </Reveal>
        </div>
      </section>
    </>
  );
};
