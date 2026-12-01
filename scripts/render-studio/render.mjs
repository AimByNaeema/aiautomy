// AIAUTOMY render studio — regenerates the 3D card illustrations.
//   CHROME_PATH=/path/to/chrome node scripts/render-studio/render.mjs [scene ...]
// Writes PNGs to scripts/render-studio/out/; convert them to
// public/images/renders/<scene>-{640,1200}.webp (e.g. with sharp or cwebp).
// Files are served to the page through Playwright request interception.
import { chromium } from 'playwright';
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'fs';
import { extname, join, dirname } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'scripts', 'render-studio', 'out');
mkdirSync(OUT, { recursive: true });
const only = process.argv.slice(2);
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript' };

const b = await chromium.launch({ ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}), args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width: 1600, height: 1000 } });
await p.route('http://studio.local/**', (route) => {
  const path = ROOT + new URL(route.request().url()).pathname;
  if (!existsSync(path)) return route.fulfill({ status: 404, body: 'missing' });
  route.fulfill({ status: 200, contentType: TYPES[extname(path)] || 'application/octet-stream', body: readFileSync(path) });
});
p.on('pageerror', (e) => console.log('ERR', e.message));
p.on('console', (m) => m.type() === 'error' && console.log('CONSOLE', m.text()));
await p.goto('http://studio.local/scripts/render-studio/studio.html');
await p.waitForFunction(() => window.READY, null, { timeout: 120000 });
const keys = only.length ? only : await p.evaluate(() => window.SCENES);
for (const k of keys) {
  const t = Date.now();
  const url = await p.evaluate((k) => window.renderScene(k), k);
  writeFileSync(`${OUT}/${k}.png`, Buffer.from(url.split(',')[1], 'base64'));
  console.log(k, Date.now() - t, 'ms');
}
await b.close();
