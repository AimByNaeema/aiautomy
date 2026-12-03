import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import App, { preloadRoute } from './App.tsx';
// Self-hosted fonts (no third-party font requests)
import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import './index.css';

// Enables scroll-reveal styles only once JS is running, so prerendered HTML
// and no-JS visitors always see fully visible content.
document.documentElement.classList.add('js-reveal');

// Load the current page's code first, so React replaces the prerendered HTML
// with the same page in one step instead of showing a loading spinner.
preloadRoute(window.location.pathname).finally(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});
