"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Download, Maximize2 } from "lucide-react";

type Props = { pages: string[]; pdf: string };

/** Book-style viewer: single page on mobile, two-page spreads on desktop. Keyboard ← → supported. */
export default function CatalogueViewer({ pages, pdf }: Props) {
  // spreads: [0], [1,2], [3,4], [5,6], [7]
  const spreads: number[][] = [[0]];
  for (let i = 1; i < pages.length - 1; i += 2) spreads.push([i, i + 1].filter((n) => n < pages.length - 1));
  if (pages.length > 1) spreads.push([pages.length - 1]);

  const [page, setPage] = useState(0); // mobile index
  const [spread, setSpread] = useState(0); // desktop index

  const next = useCallback(() => { setPage((p) => Math.min(p + 1, pages.length - 1)); setSpread((s) => Math.min(s + 1, spreads.length - 1)); }, [pages.length, spreads.length]);
  const prev = useCallback(() => { setPage((p) => Math.max(p - 1, 0)); setSpread((s) => Math.max(s - 1, 0)); }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "ArrowRight") next(); if (e.key === "ArrowLeft") prev(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  const goto = (i: number) => { setPage(i); setSpread(spreads.findIndex((s) => s.includes(i))); };
  const current = spreads[spread];

  const Nav = ({ disabledPrev, disabledNext, label }: { disabledPrev: boolean; disabledNext: boolean; label: string }) => (
    <div className="mt-6 flex items-center justify-center gap-6">
      <button type="button" onClick={prev} disabled={disabledPrev} aria-label="Previous page" className="grid h-12 w-12 place-items-center rounded-full border border-forest/20 text-forest transition hover:bg-forest hover:text-ivory disabled:opacity-30"><ChevronLeft className="h-5 w-5" /></button>
      <p className="min-w-28 text-center text-sm font-medium text-charcoal-600" aria-live="polite">{label}</p>
      <button type="button" onClick={next} disabled={disabledNext} aria-label="Next page" className="grid h-12 w-12 place-items-center rounded-full border border-forest/20 text-forest transition hover:bg-forest hover:text-ivory disabled:opacity-30"><ChevronRight className="h-5 w-5" /></button>
    </div>
  );

  return (
    <div>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a href={pdf} download className="btn-primary"><Download className="h-4 w-4" /> Download PDF</a>
        <a href={pdf} target="_blank" rel="noopener noreferrer" className="btn-outline"><Maximize2 className="h-4 w-4" /> Open full screen</a>
      </div>

      {/* Mobile: single page */}
      <div className="mt-10 md:hidden">
        <div className="relative mx-auto aspect-[1240/1754] max-w-md overflow-hidden rounded-lg bg-white shadow-2xl shadow-forest-900/20">
          <Image src={pages[page]} alt={`Super Foods catalogue — page ${page + 1} of ${pages.length}`} fill sizes="100vw" className="object-contain" priority={page === 0} />
        </div>
        <Nav disabledPrev={page === 0} disabledNext={page === pages.length - 1} label={`Page ${page + 1} / ${pages.length}`} />
      </div>

      {/* Desktop: spreads */}
      <div className="mt-12 hidden md:block">
        <div className="mx-auto flex max-w-5xl justify-center [perspective:2000px]">
          {current.map((i, k) => (
            <div
              key={i}
              className={`relative aspect-[1240/1754] w-1/2 max-w-[480px] overflow-hidden bg-white shadow-2xl shadow-forest-900/25 ${current.length === 2 ? (k === 0 ? "rounded-l-lg" : "rounded-r-lg") : "rounded-lg"}`}
            >
              <Image src={pages[i]} alt={`Super Foods catalogue — page ${i + 1} of ${pages.length}`} fill sizes="480px" className="object-contain" priority={spread === 0} />
              {current.length === 2 && <div className={`pointer-events-none absolute inset-y-0 w-10 ${k === 0 ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r"} from-black/15 to-transparent`} aria-hidden />}
            </div>
          ))}
        </div>
        <Nav disabledPrev={spread === 0} disabledNext={spread === spreads.length - 1} label={current.length === 2 ? `Pages ${current[0] + 1}–${current[1] + 1} / ${pages.length}` : `Page ${current[0] + 1} / ${pages.length}`} />
      </div>

      <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3" aria-label="Jump to page">
        {pages.map((src, i) => {
          const active = i === page || current.includes(i);
          return (
            <li key={src}>
              <button type="button" onClick={() => goto(i)} aria-label={`Go to page ${i + 1}`} aria-current={active ? "true" : undefined} className={`relative block h-20 w-14 overflow-hidden rounded border-2 transition ${active ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"}`}>
                <Image src={src} alt="" fill sizes="56px" className="object-cover" />
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
