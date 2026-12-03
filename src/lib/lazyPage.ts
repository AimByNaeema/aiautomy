import React, { lazy } from 'react';

/**
 * A code-split page that can also be loaded ahead of time.
 *
 * React.lazy always shows the Suspense fallback on its first render, even if
 * the chunk is already downloaded. On a direct visit that wiped the
 * prerendered HTML and flashed a "Loading page" spinner before the real page
 * came back. Pages made with lazyPage() render straight away once preload()
 * has finished, so main.tsx can preload the current route before the first
 * render and the prerendered content is swapped for identical content
 * without a blank moment.
 */
export type PreloadablePage = React.FC<Record<string, unknown>> & { preload: () => Promise<unknown> };

export function lazyPage<T extends Record<string, unknown>>(loader: () => Promise<T>, key: keyof T): PreloadablePage {
  let loaded: React.ComponentType<any> | null = null;
  let pending: Promise<{ default: React.ComponentType<any> }> | null = null;

  const load = () => {
    if (!pending) {
      pending = loader().then((m) => {
        loaded = m[key] as React.ComponentType<any>;
        return { default: loaded };
      });
    }
    return pending;
  };

  const Lazy = lazy(load);
  const Page = ((props: Record<string, unknown>) =>
    React.createElement(loaded ?? Lazy, props)) as PreloadablePage;
  Page.preload = load;
  return Page;
}
