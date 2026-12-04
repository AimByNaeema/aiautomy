// Reads a prospect store's PUBLIC pages once, so a free chatbot demo can be
// grounded in that store's own products and policies.
//
// Safety rules (this runs on our server, on a URL an admin typed):
//   - https only, standard port, no credentials in the URL
//   - every hostname is resolved first and refused if it points at a private,
//     loopback, link-local or otherwise reserved address
//   - redirects are followed by hand (max 3) and re-checked each hop
//   - follow-up pages must stay on the same store host
//   - small timeouts and size caps on everything
// Nothing is ever posted to the store: GET requests only.

import dns from 'dns/promises';
import net from 'net';

const UA = 'Mozilla/5.0 (compatible; AIAutomyDemoBuilder/1.0; +https://www.aiautomy.com)';
const TIMEOUT_MS = 10000;
const MAX_BYTES = 1_500_000;
const MAX_PAGE_CHARS = 6000;
const MAX_KNOWLEDGE_CHARS = 40000;

function isPrivateIPv4(ip) {
  const p = ip.split('.').map(Number);
  if (p.length !== 4 || p.some((n) => Number.isNaN(n))) return true;
  const [a, b] = p;
  return (
    a === 0 || a === 10 || a === 127 ||
    (a === 100 && b >= 64 && b <= 127) ||
    (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) ||
    (a === 192 && b === 168) ||
    (a === 192 && b === 0) ||
    (a === 198 && (b === 18 || b === 19)) ||
    a >= 224
  );
}

function isPrivateIP(ip) {
  if (net.isIPv4(ip)) return isPrivateIPv4(ip);
  const v = ip.toLowerCase();
  if (v.startsWith('::ffff:')) return isPrivateIPv4(v.slice(7));
  return v === '::' || v === '::1' || v.startsWith('fc') || v.startsWith('fd') || v.startsWith('fe8') ||
    v.startsWith('fe9') || v.startsWith('fea') || v.startsWith('feb') || v.startsWith('ff');
}

export function normaliseStoreUrl(input) {
  let raw = String(input || '').trim();
  if (!raw) throw new Error('Enter the store’s website address.');
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  let u;
  try {
    u = new URL(raw);
  } catch {
    throw new Error('That does not look like a website address.');
  }
  u.protocol = 'https:';
  if (u.username || u.password) throw new Error('Addresses with a username or password are not allowed.');
  if (u.port && u.port !== '443') throw new Error('Only normal website addresses are allowed.');
  const host = u.hostname.toLowerCase();
  if (!host.includes('.') || host.endsWith('.local') || host.endsWith('.internal') || host === 'localhost' || net.isIP(host)) {
    throw new Error('Only public website addresses are allowed.');
  }
  return new URL(`https://${host}/`);
}

async function assertPublicHost(hostname) {
  const records = await dns.lookup(hostname, { all: true });
  if (!records.length || records.some((r) => isPrivateIP(r.address))) {
    throw new Error('That address is not a public website.');
  }
}

async function safeGet(url, { accept = 'text/html' } = {}) {
  let current = new URL(url);
  for (let hop = 0; hop < 4; hop += 1) {
    if (current.protocol !== 'https:') throw new Error('Only https pages are read.');
    await assertPublicHost(current.hostname);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
    let res;
    try {
      res = await fetch(current, { redirect: 'manual', signal: controller.signal, headers: { 'user-agent': UA, accept } });
    } finally {
      clearTimeout(timer);
    }
    if (res.status >= 300 && res.status < 400 && res.headers.get('location')) {
      current = new URL(res.headers.get('location'), current);
      continue;
    }
    const reader = res.body?.getReader();
    const chunks = [];
    let size = 0;
    if (reader) {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.length;
        if (size > MAX_BYTES) { await reader.cancel(); break; }
        chunks.push(value);
      }
    }
    const text = Buffer.concat(chunks.map((c) => Buffer.from(c))).toString('utf-8');
    return { status: res.status, url: current, text, contentType: res.headers.get('content-type') || '' };
  }
  throw new Error('Too many redirects.');
}

function decodeEntities(s) {
  return s
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&rsquo;|&lsquo;/g, '’')
    .replace(/&ldquo;|&rdquo;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&ndash;/g, '–').replace(/&mdash;/g, '—')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

export function htmlToText(html) {
  let h = String(html || '');
  const main = h.match(/<main[\s\S]*?<\/main>/i);
  if (main) h = main[0];
  return decodeEntities(
    h
      .replace(/<(script|style|noscript|svg|template|iframe)[\s\S]*?<\/\1>/gi, ' ')
      .replace(/<(br|\/p|\/div|\/li|\/h[1-6]|\/tr)[^>]*>/gi, '\n')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/[ \t\f\v]+/g, ' ')
    .replace(/\s*\n\s*/g, '\n')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

function metaContent(html, name) {
  const re = new RegExp(`<meta[^>]+(?:name|property)=["']${name}["'][^>]*content=["']([^"']*)["']`, 'i');
  const m = html.match(re);
  return m ? decodeEntities(m[1]).trim() : '';
}

function storeNameFrom(html, host) {
  const site = metaContent(html, 'og:site_name');
  if (site) return site.slice(0, 80);
  const t = (html.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
  if (t) {
    const parts = decodeEntities(t).split(/\s[–\-|:]\s/).map((x) => x.trim()).filter(Boolean);
    const last = parts[parts.length - 1];
    if (last && last.length <= 40) return last;
    if (parts[0]) return parts[0].slice(0, 60);
  }
  return host.replace(/^www\./, '');
}

const USEFUL_PAGE = /(faq|help|licen[cs]e|terms-of-use|shipping|delivery|return|refund|about|contact|how-to|download|support|commercial)/i;

function sameStore(a, b) {
  return a.replace(/^www\./, '') === b.replace(/^www\./, '');
}

function usefulLinks(html, base) {
  const out = new Set();
  for (const m of html.matchAll(/href=["']([^"'#]+)["']/gi)) {
    let u;
    try { u = new URL(m[1], base); } catch { continue; }
    if (u.protocol !== 'https:' || !sameStore(u.hostname, base.hostname)) continue;
    if (!USEFUL_PAGE.test(u.pathname)) continue;
    if (/\/(cart|account|checkout|search|collections|products)\b/.test(u.pathname)) continue;
    u.search = '';
    out.add(u.toString());
    if (out.size >= 12) break;
  }
  return [...out];
}

function money(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n.toFixed(2) : String(v);
}

async function readShopifyProducts(base) {
  try {
    const r = await safeGet(new URL('/products.json?limit=60', base), { accept: 'application/json' });
    if (r.status !== 200 || !/json/.test(r.contentType)) return null;
    const data = JSON.parse(r.text);
    if (!Array.isArray(data.products)) return null;
    return data.products.map((p) => {
      const prices = (p.variants || []).map((v) => Number(v.price)).filter(Number.isFinite);
      const min = prices.length ? Math.min(...prices) : null;
      const max = prices.length ? Math.max(...prices) : null;
      const desc = htmlToText(p.body_html || '').replace(/\n/g, ' ').slice(0, 450);
      return {
        title: String(p.title || '').slice(0, 140),
        url: new URL(`/products/${p.handle}`, base).toString(),
        type: p.product_type || '',
        price: min === null ? '' : min === max ? money(min) : `${money(min)}–${money(max)}`,
        options: (p.variants || []).slice(0, 6).map((v) => v.title).filter((t) => t && t !== 'Default Title'),
        description: desc,
      };
    });
  } catch {
    return null;
  }
}

/**
 * Reads a store's public pages and returns the text a demo assistant may
 * answer from, plus where each part came from.
 */
export async function buildStoreKnowledge(inputUrl) {
  const base = normaliseStoreUrl(inputUrl);
  const home = await safeGet(base);
  if (home.status >= 400) throw new Error(`The store’s home page answered with an error (${home.status}).`);
  const finalBase = new URL('/', home.url);
  const storeName = storeNameFrom(home.text, finalBase.hostname);
  const sources = [];
  const parts = [];

  const description = metaContent(home.text, 'description') || metaContent(home.text, 'og:description');
  parts.push(`STORE: ${storeName}\nWEBSITE: ${finalBase.toString()}${description ? `\nDESCRIPTION: ${description}` : ''}`);
  sources.push({ kind: 'home', url: finalBase.toString() });

  const products = await readShopifyProducts(finalBase);
  const currency = (home.text.match(/"currency"\s*:\s*"([A-Z]{3})"/) || home.text.match(/Shopify\.currency\s*=\s*\{"active":"([A-Z]{3})"/) || [])[1] || '';
  if (products && products.length) {
    sources.push({ kind: 'products', url: new URL('/products.json', finalBase).toString(), count: products.length });
    const lines = products.map((p) =>
      `- ${p.title}${p.type ? ` [${p.type}]` : ''}${p.price ? ` | price ${currency ? `${currency} ` : ''}${p.price}` : ''}${p.options.length ? ` | options: ${p.options.join(', ')}` : ''} | ${p.url}${p.description ? `\n  ${p.description}` : ''}`
    );
    parts.push(`PRODUCTS (${products.length} of the store’s products, from its public catalogue):\n${lines.join('\n')}`);
  } else {
    const homeText = htmlToText(home.text).slice(0, MAX_PAGE_CHARS);
    if (homeText) parts.push(`HOME PAGE TEXT:\n${homeText}`);
  }

  const candidates = new Set(usefulLinks(home.text, finalBase));
  if (products) {
    for (const p of ['/policies/refund-policy', '/policies/shipping-policy', '/policies/terms-of-service', '/policies/contact-information', '/pages/faq', '/pages/faqs']) {
      candidates.add(new URL(p, finalBase).toString());
    }
  }

  let read = 0;
  for (const url of candidates) {
    if (read >= 9) break;
    try {
      const r = await safeGet(url);
      if (r.status !== 200 || !sameStore(r.url.hostname, finalBase.hostname)) continue;
      const text = htmlToText(r.text).slice(0, MAX_PAGE_CHARS);
      if (text.length < 80) continue;
      read += 1;
      sources.push({ kind: 'page', url: r.url.toString() });
      parts.push(`PAGE ${r.url.pathname}:\n${text}`);
    } catch {
      // A page that cannot be read is simply left out.
    }
  }

  const knowledge = parts.join('\n\n').slice(0, MAX_KNOWLEDGE_CHARS);
  const has = (re) => sources.some((s) => re.test(s.url));
  const suggested = [];
  if (products && products[0]) suggested.push(`What do I get with “${products[0].title.slice(0, 60)}”?`);
  if (has(/licen[cs]e|commercial|terms/i)) suggested.push('Can I use these designs for products I sell?');
  if (has(/refund|return/i)) suggested.push('Can I get a refund?');
  if (has(/shipping|delivery/i)) suggested.push(products && products.every((p) => /digital|download|png|svg|pdf|template|planner|clipart|font/i.test(`${p.title} ${p.type}`)) ? 'How do I get my files after I buy?' : 'How long does delivery take?');
  if (suggested.length < 3) suggested.push('What do you sell?');
  if (suggested.length < 3) suggested.push('How can I contact the shop owner?');

  return {
    storeName,
    storeUrl: finalBase.toString(),
    knowledge,
    sources,
    suggestedQuestions: suggested.slice(0, 4),
    productCount: products ? products.length : 0,
  };
}

export function slugForHost(hostname) {
  return hostname
    .toLowerCase()
    .replace(/^www\./, '')
    .replace(/^shop\./, '')
    .replace(/\.(myshopify\.com|com\.au|co\.uk|com|store|shop|net|org|co|io)$/, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48) || 'store';
}
