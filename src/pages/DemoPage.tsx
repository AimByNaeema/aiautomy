import React, { useEffect, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUp, Info, Loader2, Sparkles } from 'lucide-react';
import { usePageMetadata } from '../hooks/usePageMetadata';
import { publicFetch } from '../lib/api';
import { OFFER } from '../data/site';

/**
 * /demo/:slug — a free AI chatbot demo for one prospect store.
 *
 * The admin builds it from the store's public pages (Admin → Store demos) and
 * shares the link by hand. The assistant answers only from what was read from
 * that store's own pages. The page says plainly that it is a demo by AI Automy,
 * not the store's official assistant, and it is kept out of search results.
 */

interface DemoInfo {
  slug: string;
  store_name: string;
  store_url: string;
  suggested_questions: string[];
}

interface Msg {
  role: 'user' | 'assistant';
  content: string;
}

function hostOf(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

/** Turns bare links in an answer into clickable links; everything else stays plain text. */
// Turns the assistant's reply into text plus safe links. Handles Markdown links
// "[name](https://…)" (the link text may itself contain one level of [brackets]),
// bare https URLs, and drops Markdown bold/italic markers. Only http(s) links are made.
const LINK_RE = /\[((?:[^[\]]|\[[^[\]]*\])+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s)]+)/g;
const LINK_CLASS = 'underline underline-offset-2 text-orange-300 hover:text-orange-200';

function Linkified({ text }: { text: string }) {
  const clean = text.replace(/\*\*(.+?)\*\*/g, '$1').replace(/(^|\s)\*(\S[^*]*?)\*(?=\s|[.,!?]|$)/g, '$1$2');
  const out: React.ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  LINK_RE.lastIndex = 0;
  while ((m = LINK_RE.exec(clean)) !== null) {
    if (m.index > last) out.push(<React.Fragment key={`t${last}`}>{clean.slice(last, m.index)}</React.Fragment>);
    // A bare URL at the end of a sentence keeps its full stop as text, not as part of the link.
    const bare = m[3] ? m[3].replace(/[.,!?:;]+$/, '') : '';
    const href = m[2] || bare;
    const label = m[1] ? m[1].trim() : href.replace(/^https?:\/\/(www\.)?/, '');
    out.push(
      <a key={m.index} href={href} target="_blank" rel="noopener noreferrer nofollow" className={m[1] ? LINK_CLASS : `${LINK_CLASS} break-all`}>
        {label}
      </a>
    );
    last = m.index + (m[1] ? m[0].length : bare.length);
  }
  if (last < clean.length) out.push(<React.Fragment key={`t${last}`}>{clean.slice(last)}</React.Fragment>);
  return <>{out}</>;
}

export const DemoPage: React.FC = () => {
  const { slug = '' } = useParams();
  const [demo, setDemo] = useState<DemoInfo | null>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'missing'>('loading');
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  usePageMetadata({
    title: demo ? `${demo.store_name} — AI assistant demo | AIAUTOMY` : 'AI assistant demo | AIAUTOMY',
    description: 'A free AI chatbot demo built by AI Automy from a store’s public pages.',
    noIndex: true,
  });

  useEffect(() => {
    let cancelled = false;
    setState('loading');
    publicFetch(`/api/demos/${encodeURIComponent(slug)}`)
      .then(async (res) => {
        if (!res.ok) throw new Error('missing');
        const data = (await res.json()) as DemoInfo;
        if (cancelled) return;
        setDemo(data);
        setMessages([
          {
            role: 'assistant',
            content: `Hi! I’m a demo assistant for ${data.store_name}. Ask me anything a shopper might ask: products, files, licences, refunds or delivery.`,
          },
        ]);
        setState('ready');
      })
      .catch(() => !cancelled && setState('missing'));
    return () => {
      cancelled = true;
    };
  }, [slug]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, sending]);

  async function send(text: string) {
    const q = text.trim();
    if (!q || sending || !demo) return;
    const next: Msg[] = [...messages, { role: 'user', content: q }];
    setMessages(next);
    setInput('');
    setError(null);
    setSending(true);
    try {
      const res = await publicFetch(`/api/demos/${encodeURIComponent(demo.slug)}/chat`, {
        method: 'POST',
        body: JSON.stringify({ messages: next.slice(1) }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'The assistant could not answer just now.');
      setMessages([...next, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'The assistant could not answer just now.');
    } finally {
      setSending(false);
    }
  }

  if (state === 'loading') {
    return (
      <div className="min-h-[70vh] grid place-items-center" role="status" aria-label="Loading demo">
        <span className="h-10 w-10 rounded-full border-2 border-white/10 border-t-orange-500 animate-spin" />
      </div>
    );
  }

  if (state === 'missing' || !demo) {
    return (
      <section className="pt-36 pb-24">
        <div className="container-x max-w-2xl text-center">
          <h1 className="font-display text-4xl text-[var(--color-ivory)]">This demo is not available</h1>
          <p className="mt-4 text-[var(--color-ivory-dim)]">The link may be old, or the demo has been turned off.</p>
          <Link to={OFFER.href} className="btn-primary mt-8 inline-flex">
            Ask for a demo for your store <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    );
  }

  const host = hostOf(demo.store_url);
  const askedOnce = messages.some((m) => m.role === 'user');
  const contactHref = `/contact?services=ai-agents&brief=${encodeURIComponent(`I tried the AI assistant demo for ${demo.store_name} (${host}) and would like to talk about it.`)}`;

  return (
    <section className="relative pt-28 pb-20 md:pt-32">
      <div className="container-x max-w-4xl">
        <p className="eyebrow mb-5 flex items-center gap-3">
          <span className="h-px w-8 bg-orange-400/60" aria-hidden />
          Free AI chatbot demo
        </p>
        <h1 className="font-display font-semibold text-[clamp(2.2rem,5vw,3.8rem)] leading-[1] text-[var(--color-ivory)]">
          {demo.store_name} <span className="serif-accent text-orange-400">AI assistant</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-[var(--color-ivory-dim)]">
          Built by AI Automy from the public pages of{' '}
          <a href={demo.store_url} target="_blank" rel="noopener noreferrer nofollow" className="text-[var(--color-ivory)] underline underline-offset-4 hover:text-white">{host}</a>
          . Ask it what your shoppers ask you.
        </p>
        <p className="mt-4 flex items-start gap-2 text-sm text-[var(--color-ivory-dim)]">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-orange-300" aria-hidden />
          This is a demo, not {demo.store_name}’s official assistant. It answers only from the store’s public pages, and says so when it does not know.
        </p>

        <div className="mt-10 surface rounded-[28px] overflow-hidden">
          <div ref={scrollRef} className="h-[46vh] min-h-[300px] md:h-[52vh] md:min-h-[360px] overflow-y-auto p-5 md:p-7 space-y-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-orange-500 text-[#0b0d12] rounded-br-md'
                      : 'bg-white/[0.06] border border-white/10 text-[var(--color-ivory)] rounded-bl-md'
                  }`}
                >
                  {m.role === 'assistant' ? <Linkified text={m.content} /> : m.content}
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex items-center gap-2 text-sm text-[var(--color-ivory-dim)]">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Typing…
              </div>
            )}
          </div>

          {!askedOnce && demo.suggested_questions.length > 0 && (
            <div className="flex flex-wrap gap-2 px-5 md:px-7 pb-4">
              {demo.suggested_questions.map((q) => (
                <button key={q} type="button" onClick={() => send(q)} className="chip !text-xs hover:border-orange-400/50 hover:text-white transition-colors">
                  <Sparkles className="h-3 w-3 text-orange-300" aria-hidden /> {q}
                </button>
              ))}
            </div>
          )}

          {error && <p className="px-5 md:px-7 pb-3 text-sm text-red-300" role="alert">{error}</p>}

          <form
            className="flex items-end gap-3 border-t border-white/10 p-4 md:p-5"
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
          >
            <label htmlFor="demo-input" className="sr-only">Your question</label>
            <textarea
              id="demo-input"
              rows={1}
              value={input}
              maxLength={1500}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  send(input);
                }
              }}
              placeholder={`Ask ${demo.store_name} a question…`}
              className="flex-1 resize-none rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-[15px] text-[var(--color-ivory)] placeholder:text-[var(--color-ivory-dim)] focus:outline-none focus:border-orange-400/60"
            />
            <button type="submit" disabled={sending || !input.trim()} className="btn-primary !px-4 !py-3 disabled:opacity-50" aria-label="Send">
              <ArrowUp className="h-4 w-4" />
            </button>
          </form>
        </div>

        <div className="mt-8 flex flex-col gap-4 rounded-[24px] border border-orange-400/25 bg-gradient-to-b from-orange-500/[0.10] to-transparent p-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-display text-xl text-[var(--color-ivory)]">Want this on {demo.store_name}?</p>
            <p className="mt-1 text-sm text-[var(--color-ivory-dim)]">
              The real assistant is set up with you: your own answers, your tone, and a hand-over to you for refunds, custom orders and anything it should not decide.
            </p>
          </div>
          <Link to={contactHref} className="btn-primary shrink-0">
            Talk to Naeema <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DemoPage;
