import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, type Plugin} from 'vite';

/** Preload the two fonts used above the fold so text doesn't shift when they arrive. */
const preloadFonts = (): Plugin => ({
  name: 'aiautomy-preload-fonts',
  apply: 'build',
  transformIndexHtml: {
    order: 'post',
    handler(html, ctx) {
      const files = Object.keys(ctx.bundle ?? {}).filter((f) =>
        /(plus-jakarta-sans|bricolage-grotesque)-latin-wght-normal-[\w-]+\.woff2$/.test(f)
      );
      return files.map((f) => ({
        tag: 'link',
        attrs: { rel: 'preload', href: `/${f}`, as: 'font', type: 'font/woff2', crossorigin: '' },
        injectTo: 'head' as const,
      }));
    },
  },
});

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), preloadFonts()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
