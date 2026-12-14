import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import CTASection from "@/components/CTASection";
import { Stars } from "@/components/TestimonialSection";
import { testimonials, ratingSummary } from "@/data/testimonials";
import { products } from "@/data/products";
import { formatDate } from "@/data/blog";
import { pageMetadata } from "@/lib/site";
import { company } from "@/data/company";

export const metadata = pageMetadata({
  title: "Testimonials — Client Reviews and Feedback",
  description: "Read what clients say about Super Foods — ratings and reviews for our white sesame, quinoa, chia seeds, buckwheat hull and more.",
  path: "/testimonials",
});

const productLink = (name: string) => products.find((p) => p.name.toLowerCase() === name.toLowerCase());

export default function TestimonialsPage() {
  const max = Math.max(...ratingSummary.breakdown.map((b) => b.count));
  return (
    <>
      <PageHeader eyebrow="Testimonials" title="Ratings & reviews" intro="Feedback shared by our clients and buyers." crumbs={[{ name: "Testimonials", path: "/testimonials" }]} />
      <section className="section">
        <div className="container grid gap-14 lg:grid-cols-12">
          <aside className="lg:col-span-4">
            <div className="rounded-[1.5rem] border border-sand-300 p-8 lg:sticky lg:top-28">
              <p className="label">Overall Rating</p>
              <p className="mt-2 font-display text-6xl text-forest-900">{ratingSummary.average}<span className="text-2xl text-charcoal-400"> / 5</span></p>
              <div className="mt-2"><Stars value={ratingSummary.average} className="h-5 w-5" /></div>
              <p className="mt-2 text-sm text-charcoal-500">Reviewed by {ratingSummary.count} users</p>
              <ul className="mt-8 space-y-2" aria-label="Rating breakdown">
                {ratingSummary.breakdown.map((b) => (
                  <li key={b.stars} className="flex items-center gap-3 text-sm">
                    <span className="w-6 text-charcoal-600">{b.stars}★</span>
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-sand"><span className="block h-full rounded-full bg-gold" style={{ width: `${(b.count / max) * 100}%` }} /></span>
                    <span className="w-6 text-right text-charcoal-500">{b.count}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-8 grid grid-cols-3 gap-3 border-t border-sand-300 pt-6 text-center">
                {ratingSummary.metrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse"><dt className="text-[0.7rem] text-charcoal-500">{m.label}</dt><dd className="font-display text-xl text-forest">{m.value}</dd></div>
                ))}
              </dl>
              <a href={`mailto:${company.email}?subject=${encodeURIComponent("Testimonial for Super Foods")}`} className="btn-outline mt-8 w-full">Write a Review</a>
            </div>
          </aside>
          <ol className="space-y-6 lg:col-span-8">
            {testimonials.map((t) => {
              const prod = productLink(t.product);
              return (
                <li key={t.id} id={t.id} className="scroll-mt-28">
                  <figure className="rounded-[1.5rem] border border-sand-300 bg-ivory p-8 md:p-10">
                    <blockquote className="font-display text-2xl leading-snug text-forest-900 md:text-3xl">“{t.text}”</blockquote>
                    <figcaption className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-sand-300 pt-6 text-sm">
                      <span className="flex items-center gap-3">
                        <span className="grid h-11 w-11 place-items-center rounded-full bg-forest font-display text-lg text-ivory" aria-hidden>{t.name[0]}</span>
                        <span><span className="block font-semibold text-charcoal">{t.name}</span><span className="text-charcoal-500">Product: {prod ? <Link href={`/products/${prod.slug}`} className="underline underline-offset-4 hover:text-forest">{t.product}</Link> : t.product}</span></span>
                      </span>
                      <time dateTime={t.date} className="text-charcoal-500">{formatDate(t.date)}</time>
                    </figcaption>
                  </figure>
                </li>
              );
            })}
          </ol>
        </div>
      </section>
      <CTASection />
    </>
  );
}
