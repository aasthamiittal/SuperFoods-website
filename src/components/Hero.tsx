import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Reveal from "./Reveal";
import { products } from "@/data/products";

const facts = [
  { value: "2012", label: "Established in Jalore" },
  { value: String(products.length), label: "Super seed products" },
  { value: "Quinoa GOLD", label: "Our own brand" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ivory" aria-labelledby="hero-title">
      <div className="grain absolute inset-0 opacity-50" aria-hidden />
      <div className="container relative grid gap-12 pb-16 pt-10 md:pt-16 lg:grid-cols-12 lg:gap-8 lg:pb-24">
        <div className="flex flex-col justify-center lg:col-span-6 xl:col-span-6">
          <Reveal>
            <p className="eyebrow">Manufacturer · Processor · Exporter</p>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 id="hero-title" className="mt-6 text-display-xl">
              Nature’s finest <em className="font-light italic text-olive-700">super seeds,</em> processed in Rajasthan for global supply.
            </h1>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-7 max-w-xl text-lg leading-relaxed text-charcoal-600">
              Super Foods is the reliable manufacturer, processor, exporter and supplier of white, red and black quinoa, chia, flax, hemp, pumpkin, sunflower seeds and much more — safe for consumption, fresh, and backed by in-house quality testing.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/products" className="btn-primary">Explore Products <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/contact#enquiry" className="btn-outline">Request a Quote</Link>
            </div>
          </Reveal>
          <Reveal delay={0.24}>
            <dl className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-sand-300 pt-8">
              {facts.map((f) => (
                <div key={f.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-xs leading-snug text-charcoal-500">{f.label}</dt>
                  <dd className="order-1 whitespace-nowrap font-display text-xl text-forest-900 md:text-2xl xl:text-3xl">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="relative lg:col-span-6 xl:col-span-6">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] lg:ml-auto">
            <div className="absolute inset-0 overflow-hidden rounded-t-[999px] rounded-b-[2rem] bg-sand">
              <Image src="/images/products/organic-quinoa-seeds-gen.jpg" alt="Quinoa GOLD organic white quinoa pouch and bowl by Super Foods" fill priority sizes="(min-width:1024px) 34rem, 90vw" className="object-cover" />
            </div>
            <div className="absolute -left-4 bottom-10 w-[42%] overflow-hidden rounded-2xl border-4 border-ivory bg-sand shadow-2xl shadow-forest-900/20 md:-left-10">
              <div className="relative aspect-square">
                <Image src="/images/products/pumpkin-seeds-gen.jpg" alt="Green pumpkin seeds" fill sizes="220px" className="object-cover" />
              </div>
            </div>
            <div className="absolute -right-2 top-16 w-[34%] overflow-hidden rounded-2xl border-4 border-ivory bg-sand shadow-2xl shadow-forest-900/20 md:-right-6">
              <div className="relative aspect-square">
                <Image src="/images/products/flax-seeds-gen.jpg" alt="Brown flax seeds" fill sizes="180px" className="object-cover" />
              </div>
            </div>
            <div className="absolute bottom-0 right-6 translate-y-1/2 rounded-full bg-forest px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory shadow-lg">
              Jalore · Rajasthan · India
            </div>
          </div>
        </div>
      </div>

      {/* Product ticker */}
      <div className="relative border-y border-sand-300/70 bg-sand-100 py-4" aria-hidden>
        <div className="flex w-max animate-[ticker_45s_linear_infinite] gap-10 whitespace-nowrap font-display text-lg italic text-forest/70">
          {[...products, ...products].map((p, i) => (
            <span key={i} className="flex items-center gap-10">{p.name}<span className="h-1.5 w-1.5 rounded-full bg-gold" /></span>
          ))}
        </div>
      </div>
    </section>
  );
}
