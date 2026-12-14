import Link from "next/link";
import { Mail, MapPin, Phone, MessageCircle, ExternalLink } from "lucide-react";
import Logo from "./Logo";
import { company, telHref } from "@/data/company";
import { footerLinks } from "@/data/navigation";
import { products } from "@/data/products";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-900 text-ivory/75">
      <div className="container grid gap-12 py-16 md:grid-cols-2 md:py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-[0.95rem] leading-relaxed">
            Reliable manufacturer, processor, exporter and supplier of quinoa, chia, flax, hemp, pumpkin, sunflower and other super seeds. Incorporated in 2012 in Jalore, Rajasthan.
          </p>
          <dl className="mt-6 space-y-1 text-sm">
            <div className="flex gap-2"><dt className="text-ivory/50">Brand:</dt><dd className="text-ivory">{company.brand}</dd></div>
            <div className="flex gap-2"><dt className="text-ivory/50">GST No.:</dt><dd className="text-ivory">{company.gst}</dd></div>
          </dl>
        </div>

        <div className="lg:col-span-2">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-gold-300">Quick Links</h2>
          <ul className="mt-5 space-y-2.5 text-sm">
            {footerLinks.map((l) => (
              <li key={l.href}><Link href={l.href} className="hover:text-ivory">{l.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-gold-300">Products</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {products.map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`} className="hover:text-ivory">{p.name}</Link></li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <h2 className="font-sans text-xs font-semibold uppercase tracking-eyebrow text-gold-300">Contact</h2>
          <ul className="mt-5 space-y-4 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden /><span><span className="block text-ivory">Manufacturing</span>{company.manufacturingAddress.full}</span></li>
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden /><span><span className="block text-ivory">Head Office</span>{company.headOffice.full}</span></li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden />
              <span className="flex flex-col">{company.phones.map((p) => <a key={p} href={telHref(p)} className="hover:text-ivory">{p}</a>)}</span>
            </li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden /><a href={`mailto:${company.email}`} className="hover:text-ivory">{company.email}</a></li>
            <li className="flex gap-3"><MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-gold-300" aria-hidden /><a href={company.whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">WhatsApp {company.whatsapp[0]}</a></li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-xs">
            {company.profiles.map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ivory/60 hover:text-ivory">{p.label} <ExternalLink className="h-3 w-3" aria-hidden /></a>
            ))}
            <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-ivory/60 hover:text-ivory">360° Google Tour <ExternalLink className="h-3 w-3" aria-hidden /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-ivory/10">
        <div className="container flex flex-col gap-3 py-6 text-xs text-ivory/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} SUPER FOODS. All Rights Reserved.</p>
          <p className="flex gap-5"><Link href="/site-map" className="hover:text-ivory">Site Map</Link><Link href="/careers" className="hover:text-ivory">Careers</Link></p>
        </div>
      </div>
      <p aria-hidden className="pointer-events-none absolute -bottom-10 right-0 select-none font-display text-[10rem] italic leading-none text-ivory/[0.03] md:text-[14rem]">Super Foods</p>
    </footer>
  );
}
