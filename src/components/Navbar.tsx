"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Mail, Menu, Phone, X, ArrowRight, BookOpen } from "lucide-react";
import Logo from "./Logo";
import { mainNav, productMenu } from "@/data/navigation";
import { company, telHref } from "@/data/company";

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileProducts, setMobileProducts] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && (setMobileOpen(false), setMegaOpen(false));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href) || (href === "/products" && pathname.startsWith("/categories")));
  const openMega = () => (clearTimeout(closeTimer.current), setMegaOpen(true));
  const closeMega = () => (closeTimer.current = setTimeout(() => setMegaOpen(false), 120));

  return (
    <>
      {/* Utility bar */}
      <div className="hidden bg-forest-900 text-[0.78rem] text-ivory/75 md:block">
        <div className="container flex h-10 items-center justify-between">
          <p>Manufacturer · Processor · Exporter · Supplier — Jalore, Rajasthan</p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2 hover:text-gold-300">
              <Mail className="h-3.5 w-3.5" aria-hidden /> {company.email}
            </a>
            <a href={telHref(company.phones[0])} className="inline-flex items-center gap-2 hover:text-gold-300">
              <Phone className="h-3.5 w-3.5" aria-hidden /> {company.phones[0]}
            </a>
          </div>
        </div>
      </div>

      <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? "border-b border-sand-300/70 bg-ivory/90 shadow-[0_8px_30px_-20px_rgba(0,0,0,0.25)] backdrop-blur-md" : "bg-ivory"}`}>
        <div className={`container flex items-center justify-between gap-6 transition-all ${scrolled ? "h-16" : "h-20"}`}>
          <Logo />

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) =>
                item.href === "/products" ? (
                  <li key={item.href} className="relative" onMouseEnter={openMega} onMouseLeave={closeMega}>
                    <button
                      type="button"
                      aria-expanded={megaOpen}
                      aria-controls="products-menu"
                      onClick={() => setMegaOpen((v) => !v)}
                      className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition hover:text-forest ${isActive(item.href) ? "text-forest" : "text-charcoal-600"}`}
                    >
                      Products <ChevronDown className={`h-4 w-4 transition ${megaOpen ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`relative rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition hover:text-forest ${isActive(item.href) ? "text-forest after:absolute after:inset-x-3.5 after:-bottom-0.5 after:h-px after:bg-gold" : "text-charcoal-600"}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact#enquiry" className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Request a Quote
            </Link>
            <button
              type="button"
              className="grid h-11 w-11 place-items-center rounded-full border border-forest/15 text-forest lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Desktop mega menu */}
        <div
          id="products-menu"
          onMouseEnter={openMega}
          onMouseLeave={closeMega}
          className={`absolute inset-x-0 top-full hidden border-y border-sand-300/70 bg-ivory shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] transition-all duration-200 lg:block ${megaOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}
        >
          <div className="container grid grid-cols-12 gap-8 py-10">
            <div className="col-span-3 flex flex-col justify-between border-r border-sand-300/70 pr-8">
              <div>
                <p className="eyebrow">Product Range</p>
                <p className="mt-4 font-display text-2xl leading-snug text-forest-900">Super seeds under the Quinoa GOLD brand.</p>
              </div>
              <div className="mt-6 space-y-3">
                <Link href="/products" className="link-arrow">View all products <ArrowRight className="h-4 w-4" /></Link>
                <Link href="/catalogue" className="link-arrow !text-charcoal-600"><BookOpen className="h-4 w-4" /> Digital catalogue</Link>
              </div>
            </div>
            <div className="col-span-9 grid grid-cols-4 gap-6">
              {productMenu.map((cat) => (
                <div key={cat.slug}>
                  <Link href={cat.href} className="group block">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                      <Image src={cat.image} alt={cat.name} fill sizes="220px" className="object-cover transition duration-500 group-hover:scale-105" />
                    </div>
                    <p className="mt-3 font-display text-lg text-forest-900 group-hover:text-olive-700">{cat.name}</p>
                  </Link>
                  <ul className="mt-2 space-y-1.5">
                    {cat.items.map((p) => (
                      <li key={p.href}>
                        <Link href={p.href} className="text-sm text-charcoal-600 hover:text-forest">{p.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div className={`fixed inset-0 z-[60] lg:hidden ${mobileOpen ? "" : "pointer-events-none"}`} aria-hidden={!mobileOpen}>
        <div className={`absolute inset-0 bg-forest-900/50 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"}`} onClick={() => setMobileOpen(false)} />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={`absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-ivory shadow-2xl transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-20 items-center justify-between border-b border-sand-300/70 px-6">
            <Logo />
            <button type="button" aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-forest/15" onClick={() => setMobileOpen(false)}>
              <X className="h-5 w-5" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
            <ul className="divide-y divide-sand-300/60">
              {mainNav.map((item) =>
                item.href === "/products" ? (
                  <li key={item.href} className="py-1">
                    <button type="button" className="flex w-full items-center justify-between py-3 font-display text-xl text-forest-900" aria-expanded={mobileProducts} onClick={() => setMobileProducts((v) => !v)}>
                      Products <ChevronDown className={`h-5 w-5 transition ${mobileProducts ? "rotate-180" : ""}`} />
                    </button>
                    {mobileProducts && (
                      <div className="space-y-4 pb-4 pl-1">
                        <Link href="/products" className="link-arrow">All products <ArrowRight className="h-4 w-4" /></Link>
                        {productMenu.map((cat) => (
                          <div key={cat.slug}>
                            <Link href={cat.href} className="text-xs font-semibold uppercase tracking-[0.14em] text-olive-700">{cat.name}</Link>
                            <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1.5">
                              {cat.items.map((p) => (
                                <li key={p.href}><Link href={p.href} className="text-sm text-charcoal-600">{p.label}</Link></li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} className={`block py-4 font-display text-xl ${isActive(item.href) ? "text-olive-700" : "text-forest-900"}`}>{item.label}</Link>
                  </li>
                ),
              )}
              <li><Link href="/catalogue" className="block py-4 font-display text-xl text-forest-900">Digital Catalogue</Link></li>
            </ul>
          </nav>
          <div className="space-y-3 border-t border-sand-300/70 p-6">
            <Link href="/contact#enquiry" className="btn-primary w-full">Request a Quote</Link>
            <a href={telHref(company.phones[0])} className="btn-outline w-full"><Phone className="h-4 w-4" /> {company.phones[0]}</a>
          </div>
        </div>
      </div>
    </>
  );
}
