import { useEffect } from 'react';

// Blocks this hook created and still owns. Any other page-level JSON-LD block
// in <head> came from the prerendered HTML; it is removed when the page mounts
// so each page carries exactly one copy of its own structured data (and a
// client-side navigation never leaves the previous page's block behind).
const managed = new WeakSet<Element>();

/** Injects a page-specific JSON-LD block into <head>, removed on unmount. */
export function useJsonLd(data: Record<string, unknown> | null) {
  const json = data ? JSON.stringify(data) : '';
  useEffect(() => {
    if (!json) return;
    document.head
      .querySelectorAll('script[type="application/ld+json"][data-page="true"]')
      .forEach((node) => {
        if (!managed.has(node)) node.remove();
      });
    const el = document.createElement('script');
    el.type = 'application/ld+json';
    el.dataset.page = 'true';
    el.textContent = json;
    managed.add(el);
    document.head.appendChild(el);
    return () => {
      managed.delete(el);
      el.remove();
    };
  }, [json]);
}
