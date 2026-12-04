// Minimal static file server for the built frontend (dist/), used to host
// the website on Railway alongside the backend service instead of Vercel.
//
// `npm run build` (vite build + scripts/inject-prerender.mjs) writes a
// crawlable HTML file per public route into dist/<route>/index.html, built
// from the committed prerendered/ snapshots but using the CURRENT build's
// asset hashes. Those are served for the matching route; every other path
// /admin gets the empty SPA shell, retired pages 301 to their replacements,
// and unknown URLs get a 404 with a noindex shell. Client-side
// routing (react-router-dom) keeps working on a hard refresh/direct link.
//
// Requests arriving on the old Railway hostname are 301-redirected to the
// real domain so Google consolidates everything on www.aiautomy.com.

import express from 'express';
import compression from 'compression';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { existsSync, readFileSync } from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const distDir = join(__dirname, 'dist');
const CANONICAL_ORIGIN = process.env.CANONICAL_ORIGIN || 'https://www.aiautomy.com';

const app = express();

app.use((req, res, next) => {
  const host = (req.headers.host || '').toLowerCase();
  if (host.endsWith('.up.railway.app') && process.env.DISABLE_CANONICAL_REDIRECT !== 'true') {
    return res.redirect(301, `${CANONICAL_ORIGIN}${req.originalUrl}`);
  }
  next();
});

// gzip/deflate every text response (HTML, JS, CSS, JSON, SVG).
app.use(compression());

// Vite's hashed files in /assets never change, so browsers may keep them for
// a year. Other files (renders, og image, sitemap) get a short cache, and HTML
// is always revalidated so a new deploy shows up immediately.
app.use(
  express.static(distDir, {
    index: false,
    redirect: false,
    setHeaders(res, filePath) {
      if (filePath.includes(`${join('dist', 'assets')}`)) {
        res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
      } else if (filePath.endsWith('.html')) {
        res.setHeader('Cache-Control', 'no-cache');
      } else {
        res.setHeader('Cache-Control', 'public, max-age=86400');
      }
    },
  })
);

// Old or alternative addresses that now live elsewhere. Retired pages from
// the earlier SaaS-style site go to the page that actually covers them.
// Mirrors the client-side <Navigate> routes in src/App.tsx.
const REDIRECTS = {
  '/platform': '/services',
  '/features': '/services',
  '/resources': '/faq',
  '/get-started': '/contact',
  '/login': '/admin',
  '/process': '/how-it-works',
  '/services/ai-agents': '/ai-agents',
  '/services/web-3d-development': '/web-development',
};

// Real app routes that have no prerendered file (private, not indexed).
const SPA_ONLY_ROUTES = new Set(['/admin']);

// The SPA shell, as served for unknown URLs: noindex and no canonical, so a
// mistyped link is never treated as a copy of the homepage.
let notFoundShell = null;
function getNotFoundShell() {
  if (notFoundShell) return notFoundShell;
  const shellPath = existsSync(join(distDir, 'app-shell.html')) ? join(distDir, 'app-shell.html') : join(distDir, 'index.html');
  notFoundShell = readFileSync(shellPath, 'utf-8')
    .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, follow" />')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/i, '')
    .replace(/<title>[\s\S]*?<\/title>/i, '<title>Page not found | AIAUTOMY</title>');
  return notFoundShell;
}

app.get('*', (req, res) => {
  const routePath = req.path === '/' ? '' : req.path.replace(/\/+$/, '');

  const target = REDIRECTS[routePath.toLowerCase()];
  if (target) {
    const query = req.originalUrl.includes('?') ? req.originalUrl.slice(req.originalUrl.indexOf('?')) : '';
    return res.redirect(301, target + query);
  }

  const pagePath = join(distDir, routePath, 'index.html');
  res.setHeader('Cache-Control', 'no-cache');
  if (!routePath.includes('..') && existsSync(pagePath)) {
    return res.sendFile(pagePath);
  }

  // Free chatbot demos for prospect stores: a real page (200), but never indexed.
  if (/^\/demo\/[a-z0-9-]{1,60}$/.test(routePath)) {
    return res.type('html').send(getNotFoundShell().replace(/<title>[\s\S]*?<\/title>/i, '<title>AI assistant demo | AIAUTOMY</title>'));
  }

  if (SPA_ONLY_ROUTES.has(routePath)) {
    const shell = join(distDir, 'app-shell.html');
    return res.sendFile(existsSync(shell) ? shell : join(distDir, 'index.html'));
  }

  // Unknown URL: a real 404 status. The app still loads and shows the
  // "page not found" screen with links back into the site.
  res.status(404).type('html').send(getNotFoundShell());
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`[frontend] AI Agent Studio website listening on port ${PORT}`);
});
