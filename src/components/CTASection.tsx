import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { company } from "@/data/company";

export default function CTASection({ title = "Sourcing super seeds in bulk?", text }: { title?: string; text?: string }) {
  return (
    <section className="section" aria-labelledby="cta-title">
      <div className="container">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest text-ivory">
          <Image src="/images/site/about-banner.jpg" alt="" fill sizes="100vw" className="object-cover opacity-25 mix-blend-luminosity" />
          <div className="absolute inset-0 bg-gradient-to-r from-forest-900 via-forest-900/90 to-forest-900/40" aria-hidden />
          <div className="relative grid gap-10 px-6 py-14 md:px-14 md:py-20 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="eyebrow eyebrow-light">Distributors · Wholesalers · Importers · Bulk Buyers</p>
              <h2 id="cta-title" className="mt-5 text-display-lg !text-ivory">{title}</h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ivory/75">
                {text ?? "Tell us the product, quantity and destination. Our team will respond with current pricing, packaging options and minimum order details."}
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-stretch">
              <Link href="/contact#enquiry" className="btn-gold">Request a Quote <ArrowRight className="h-4 w-4" /></Link>
              <a href={company.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-ghost-light"><MessageCircle className="h-4 w-4" /> WhatsApp Us</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
