import React, { useEffect, useState } from 'react';
import { Copy, ExternalLink, Loader2, Power, Store } from 'lucide-react';
import { adminFetch } from '../lib/api';

/**
 * Admin → Store demos. Builds a free AI chatbot demo for a prospect store from
 * its public pages, and lists the demo links. Sharing a link is always done by
 * hand: nothing here contacts the store.
 */

interface DemoRow {
  slug: string;
  store_name: string;
  store_url: string;
  sources: { kind: string; url: string; count?: number }[];
  suggested_questions: string[];
  is_active: boolean;
  updated_at: string;
}

const SITE = 'https://www.aiautomy.com';

export const StoreDemosPanel: React.FC<{ showToast: (msg: string) => void }> = ({ showToast }) => {
  const [demos, setDemos] = useState<DemoRow[]>([]);
  const [url, setUrl] = useState('');
  const [name, setName] = useState('');
  const [building, setBuilding] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    const res = await adminFetch('/api/demos/admin');
    if (res.ok) setDemos(await res.json());
  }

  useEffect(() => {
    load().catch(() => undefined);
  }, []);

  async function build(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim() || building) return;
    setBuilding(true);
    setError(null);
    try {
      const res = await adminFetch('/api/demos/admin', {
        method: 'POST',
        body: JSON.stringify({ url: url.trim(), name: name.trim() || undefined }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || 'Could not build the demo.');
      showToast(`Demo ready for ${data.store_name}: ${data.product_count} products and ${data.sources.length - 1} pages read.`);
      setUrl('');
      setName('');
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not build the demo.');
    } finally {
      setBuilding(false);
    }
  }

  async function toggle(d: DemoRow) {
    const res = await adminFetch(`/api/demos/admin/${encodeURIComponent(d.slug)}`, {
      method: 'PATCH',
      body: JSON.stringify({ is_active: !d.is_active }),
    });
    if (res.ok) {
      showToast(d.is_active ? 'Demo turned off. Its link now shows “not available”.' : 'Demo turned on again.');
      await load();
    }
  }

  function copy(link: string) {
    navigator.clipboard?.writeText(link).then(() => showToast('Demo link copied.')).catch(() => undefined);
  }

  return (
    <div className="pt-6 space-y-6 text-left">
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-start gap-3">
          <Store className="w-6 h-6 text-orange-500 shrink-0" />
          <div>
            <h3 className="text-lg font-bold text-white">Build a free chatbot demo for a store</h3>
            <p className="text-xs text-slate-400 mt-1">
              Paste the store’s website. The server reads its public products, policies and FAQ pages once, and the demo answers
              only from those. Share the link yourself; nothing is sent to the store.
            </p>
          </div>
        </div>
        <form onSubmit={build} className="grid gap-3 md:grid-cols-[2fr_1fr_auto]">
          <input
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="clipartset.com"
            aria-label="Store website"
            className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
          />
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Store name (optional)"
            aria-label="Store name"
            className="rounded-xl bg-slate-950 border border-slate-800 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
          />
          <button type="submit" disabled={building || !url.trim()} className="px-5 py-2.5 rounded-xl bg-orange-500 text-white text-sm font-bold disabled:opacity-50 flex items-center justify-center gap-2">
            {building ? <><Loader2 className="w-4 h-4 animate-spin" /> Reading store…</> : 'Build demo'}
          </button>
        </form>
        {error && <p className="text-sm text-red-400" role="alert">{error}</p>}
      </div>

      <div className="space-y-3">
        {demos.length === 0 && <p className="text-sm text-slate-500">No demos yet.</p>}
        {demos.map((d) => {
          const link = `${SITE}/demo/${d.slug}`;
          const pages = d.sources.filter((s) => s.kind === 'page').length;
          const products = d.sources.find((s) => s.kind === 'products')?.count ?? 0;
          return (
            <div key={d.slug} className={`p-5 rounded-2xl border ${d.is_active ? 'bg-slate-900 border-slate-800' : 'bg-slate-950 border-slate-900 opacity-60'}`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-bold text-white">{d.store_name}</p>
                  <p className="text-xs text-slate-400">
                    {d.store_url} · {products} products · {pages} pages · updated {new Date(d.updated_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => copy(link)} className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:bg-slate-700 flex items-center gap-1.5">
                    <Copy className="w-3.5 h-3.5" /> Copy link
                  </button>
                  <a href={`/demo/${d.slug}`} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:bg-slate-700 flex items-center gap-1.5">
                    <ExternalLink className="w-3.5 h-3.5" /> Open
                  </a>
                  <button onClick={() => toggle(d)} className="px-3 py-1.5 rounded-lg bg-slate-800 text-xs text-slate-200 hover:bg-slate-700 flex items-center gap-1.5">
                    <Power className="w-3.5 h-3.5" /> {d.is_active ? 'Turn off' : 'Turn on'}
                  </button>
                </div>
              </div>
              <p className="mt-2 font-mono text-xs text-orange-300 break-all">{link}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
