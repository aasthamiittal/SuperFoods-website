import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import Logo from "./Logo";
import { company, telHref } from "@/data/company";
import { footerLinks } from "@/data/navigation";
import { categories } from "@/data/products";

const flagshipProducts = [
  { slug: "organic-quinoa-seeds", name: "Organic Quinoa Seeds" },
  { slug: "black-chia-seeds", name: "Black Chia Seeds" },
  { slug: "pumpkin-seeds", name: "Pumpkin Seeds" },
  { slug: "flax-seeds", name: "Flax Seeds" },
];

export default function Footer() {
  return (
    <footer className="bg-forest-900 text-ivory/75">
      {/* Top brand & quote strip */}
      <div className="border-b border-ivory/10">
        <div className="container flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Logo light />
            <span className="hidden h-5 w-px bg-ivory/15 sm:block" aria-hidden />
            <p className="text-sm text-ivory/65">
              Manufacturer, processor &amp; exporter of super seeds — Jalore, Rajasthan · Est. {company.established}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <span className="rounded-full border border-ivory/15 px-3.5 py-1.5 text-ivory/80">
              Brand: <strong className="font-semibold text-gold-300">{company.brand}</strong>
            </span>
            <span className="rounded-full border border-ivory/15 px-3.5 py-1.5 text-ivory/70">
              GST: {company.gst}
            </span>
            <Link
              href="/contact#enquiry"
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-1.5 font-semibold text-forest-900 transition hover:bg-gold-300"
            >
              Request a Quote <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </div>

      {/* Main editorial grid */}
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-16">
        <div className="lg:col-span-2">
          <h2 className="font-sans text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">Explore</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition hover:text-ivory">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">Product Range</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="text-ivory/90 transition hover:text-gold-300">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 space-y-2 border-t border-ivory/10 pt-4 text-xs text-ivory/60">
            {flagshipProducts.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="transition hover:text-ivory">
                  {p.name}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link href="/products" className="inline-flex items-center gap-1 font-semibold text-gold-300 transition hover:text-ivory">
                View all 18 products <ArrowRight className="h-3 w-3" aria-hidden />
              </Link>
            </li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">Direct Contact</h2>
          <ul className="mt-5 space-y-3.5 text-sm">
            <li>
              <a href={telHref(company.phones[0])} className="inline-flex items-center gap-2.5 text-ivory/90 transition hover:text-gold-300">
                <Phone className="h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                {company.phones[0]}
              </a>
            </li>
            <li>
              <a href={company.whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-ivory/90 transition hover:text-gold-300">
                <MessageCircle className="h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                WhatsApp {company.whatsapp[0]}
              </a>
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="inline-flex items-center gap-2.5 text-ivory/90 transition hover:text-gold-300">
                <Mail className="h-4 w-4 shrink-0 text-gold-300" aria-hidden />
                {company.email}
              </a>
            </li>
          </ul>
          <p className="mt-4 text-xs text-ivory/50">
            Contact Person: <span className="text-ivory/80">{company.contactPerson}</span>
          </p>
        </div>

        <div className="lg:col-span-4">
          <h2 className="font-sans text-[11px] font-semibold uppercase tracking-eyebrow text-gold-300">Facilities</h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
            <div className="border-l border-gold-300/35 pl-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-ivory/90">Manufacturing Unit</p>
              <address className="mt-1.5 not-italic leading-relaxed text-ivory/65">
                {company.manufacturingAddress.full}
              </address>
            </div>
            <div className="border-l border-gold-300/35 pl-4 text-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-ivory/90">Head Office</p>
              <address className="mt-1.5 not-italic leading-relaxed text-ivory/65">
                {company.headOffice.full}
              </address>
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 border-t border-ivory/10 pt-5 text-xs">
            {company.profiles.map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ivory/60 transition hover:text-ivory">
                {p.label} <ArrowUpRight className="h-3 w-3" aria-hidden />
              </a>
            ))}
            <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ivory/60 transition hover:text-ivory">
              360° Google Tour <ArrowUpRight className="h-3 w-3" aria-hidden />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-ivory/10">
        <div className="container flex flex-col gap-3 py-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. All Rights Reserved.</p>
          <p className="flex flex-wrap gap-5">
            <Link href="/catalogue" className="transition hover:text-ivory">Catalogue</Link>
            <Link href="/site-map" className="transition hover:text-ivory">Site Map</Link>
            <Link href="/careers" className="transition hover:text-ivory">Careers</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
