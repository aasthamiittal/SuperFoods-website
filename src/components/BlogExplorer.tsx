"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

type Item = { slug: string; text: string; categorySlug: string };
type Props = { index: Item[]; cards: Record<string, React.ReactNode>; categories: { slug: string; name: string; count: number }[]; activeCategory?: string };

export default function BlogExplorer({ index, cards, categories, activeCategory }: Props) {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? index.filter((p) => p.text.includes(q)) : index;
  }, [index, query]);

  return (
    <div className="grid gap-12 lg:grid-cols-12">
      <aside className="lg:col-span-3">
        <div className="space-y-8 lg:sticky lg:top-28">
          <label className="relative block">
            <span className="sr-only">Search articles</span>
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-charcoal-400" aria-hidden />
            <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search articles…" className="field !rounded-full !py-2.5 pl-11" />
          </label>
          <nav aria-label="Blog categories">
            <p className="label">Categories</p>
            <ul className="mt-3 space-y-1">
              <li><Link href="/blog" className={`flex justify-between rounded-lg px-3 py-2 text-sm ${!activeCategory ? "bg-forest text-ivory" : "text-charcoal-600 hover:bg-sand-100"}`}>All articles <span>{categories.reduce((a, c) => a + c.count, 0)}</span></Link></li>
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/blog/category/${c.slug}`} aria-current={activeCategory === c.slug ? "page" : undefined} className={`flex justify-between rounded-lg px-3 py-2 text-sm ${activeCategory === c.slug ? "bg-forest text-ivory" : "text-charcoal-600 hover:bg-sand-100"}`}>
                    {c.name} <span className="opacity-70">{c.count}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>
      <div className="lg:col-span-9">
        <p className="text-sm text-charcoal-500" aria-live="polite">{results.length} article{results.length === 1 ? "" : "s"}</p>
        {results.length ? (
          <ul className="mt-6 grid gap-x-8 gap-y-14 md:grid-cols-2">
            {results.map((p) => <li key={p.slug}>{cards[p.slug]}</li>)}
          </ul>
        ) : (
          <p className="mt-10 rounded-2xl border border-dashed border-sand-300 p-12 text-center text-charcoal-500">No articles match “{query}”.</p>
        )}
      </div>
    </div>
  );
}
