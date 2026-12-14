import Link from "next/link";
import { Quote, Star } from "lucide-react";
import { testimonials, ratingSummary } from "@/data/testimonials";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export function Stars({ value, className = "h-4 w-4" }: { value: number; className?: string }) {
  return (
    <span className="inline-flex gap-0.5 text-gold" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={className} fill={i <= Math.round(value) ? "currentColor" : "none"} aria-hidden />
      ))}
    </span>
  );
}

export default function TestimonialSection({ showLink = true }: { showLink?: boolean }) {
  const [lead, ...rest] = testimonials;
  return (
    <section className="section bg-sand-100" aria-labelledby="testimonials-title">
      <div className="container">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading eyebrow="Testimonials" title={<span id="testimonials-title">What our buyers say</span>} />
          <div className="flex items-center gap-4">
            <p className="font-display text-5xl text-forest-900">{ratingSummary.average}</p>
            <div>
              <Stars value={ratingSummary.average} />
              <p className="mt-1 text-sm text-charcoal-500">Overall rating · {ratingSummary.count} reviews</p>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <figure className="relative flex h-full flex-col justify-between rounded-[1.5rem] bg-forest p-8 text-ivory md:p-10">
              <Quote className="h-10 w-10 text-gold-300" aria-hidden />
              <blockquote className="mt-8 font-display text-3xl leading-snug md:text-4xl">“{lead.text}”</blockquote>
              <figcaption className="mt-10 border-t border-ivory/15 pt-6 text-sm">
                <span className="block font-semibold text-ivory">{lead.name}</span>
                <span className="text-ivory/60">Product: {lead.product}</span>
              </figcaption>
            </figure>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {rest.map((t, i) => (
              <Reveal key={t.id} delay={i * 0.06}>
                <figure className="flex h-full flex-col justify-between rounded-[1.5rem] border border-sand-300/70 bg-ivory p-7">
                  <blockquote className="text-lg leading-relaxed text-charcoal">“{t.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 text-sm">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand font-display text-lg text-forest" aria-hidden>{t.name[0]}</span>
                    <span><span className="block font-semibold text-charcoal">{t.name}</span><span className="text-charcoal-500">{t.product}</span></span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
        {showLink && (
          <div className="mt-10"><Link href="/testimonials" className="link-arrow">Read all testimonials →</Link></div>
        )}
      </div>
    </section>
  );
}
