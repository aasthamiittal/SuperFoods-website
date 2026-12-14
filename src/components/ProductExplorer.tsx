"use client";
import { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

export type ProductIndexItem = { slug: string; name: string; category: string; text: string };
type Props = { index: ProductIndexItem[]; categories: { slug: string; name: string }[]; cards: Record<string, React.ReactNode> };

/** Client-side filtering over server-rendered product cards (keeps product data out of the JS bundle). */
export default function ProductExplorer({ index, categories, cards }: Props) {
  const params = useSearchParams();
  const router = useRouter();
  const [category, setCategory] = useState(params.get("category") ?? "all");
  const [query, setQuery] = useState(params.get("q") ?? "");

  useEffect(() => {
    const sp = new URLSearchParams();
    if (category !== "all") sp.set("category", category);
    if (query.trim()) sp.set("q", query.trim());
    const qs = sp.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  }, [category, query, router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return index.filter((p) => (category === "all" || p.category === category) && (!q || p.text.includes(q)));
  }, [index, category, query]);

  const count = (slug: string) => (slug === "all" ? index.length : index.filter((p) => p.category === slug).length);

  return (
    <div>
      <div className="sticky top-16 z-30 border-b border-sand-300/60 bg-ivory/95 py-4 backdrop-blur">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Filter by category" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 lg:pb-0">
            {[{ slug: "all", name: "All Products" }, ...categories].map((c) => (
              <button
                key={c.slug}
                role="tab"
                aria-selected={category === c.slug}
                onClick={() => setCategory(c.slug)}
                className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${category === c.slug ? "border-forest bg-forest text-ivory" : "border-sand-300 text-charcoal-600 hover:border-forest hover:text-forest"}`}
              >
                {c.name} <span className={`ml-1 text-xs ${category === c.slug ? "text-ivory/60" : "text-charcoal-400"}`}>{count(c.slug)}</span>
              </button>
            ))}
          </div>
          <label className="relative block w-full lg:w-80">
            <span className="sr-only">Search products</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" aria-hidden />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search seeds (e.g. chia, organic)" className="field !rounded-full !py-2.5 pl-11 pr-10" />
            {query && (
              <button type="button" onClick={() => setQuery("")} aria-label="Clear search" className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-charcoal-400 hover:text-forest"><X className="h-4 w-4" /></button>
            )}
          </label>
        </div>
      </div>

      <p className="mt-8 text-sm text-charcoal-500" aria-live="polite">Showing {results.length} of {index.length} products</p>
      {results.length ? (
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {results.map((p) => <li key={p.slug}>{cards[p.slug]}</li>)}
        </ul>
      ) : (
        <div className="mt-10 rounded-2xl border border-dashed border-sand-300 p-12 text-center">
          <p className="font-display text-2xl text-forest-900">No products match “{query}”.</p>
          <p className="mt-2 text-charcoal-500">Try another term, or <button className="underline" onClick={() => { setQuery(""); setCategory("all"); }}>reset filters</button>.</p>
        </div>
      )}
    </div>
  );
}
