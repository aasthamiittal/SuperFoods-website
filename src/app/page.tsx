import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, FlaskConical, Leaf, Package, ShieldCheck, Users, Eye, Factory, BookOpen } from "lucide-react";
import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import ProductCard from "@/components/ProductCard";
import TestimonialSection from "@/components/TestimonialSection";
import BlogCard from "@/components/BlogCard";
import CTASection from "@/components/CTASection";
import { categories, featuredSlugs, getProduct, productsInCategory, type Product } from "@/data/products";
import { posts } from "@/data/blog";
import { about, company } from "@/data/company";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Super Foods | Quinoa & Chia Seeds Manufacturer, Exporter, Jalore",
  description:
    "Super Foods, Jalore (Rajasthan) — manufacturer, processor, exporter and supplier of white, red and black quinoa, chia, flax, hemp, pumpkin, sunflower and other super seeds under the Quinoa GOLD brand. Since 2012.",
  path: "/",
});

const strengths = [
  { icon: Factory, title: "Manufacturer & processor", text: "We manufacture, process, export and supply directly as Manufacturers, Exporters, Wholesaler and Retailer." },
  { icon: Leaf, title: "Safe & fresh", text: "All our products are safe for consumption and are fresh, meeting the expectations of our customers and clients." },
  { icon: FlaskConical, title: "In-house quality analysts", text: "Quality tests are performed in-house to ensure products are of good quality and meet international standard quality." },
  { icon: Eye, title: "Transparent business", text: "We believe in transparent business policies and provide every detail about our products and services before you deal with us." },
  { icon: Users, title: "Experienced team", text: "Quality check experts, financial administrators and marketing experts with hands-on experience across production and quality checking." },
  { icon: Package, title: "Our own brand", text: "Products are packed under our brand, Quinoa GOLD, with packaging details listed on each product page." },
];

export default function HomePage() {
  const featured = featuredSlugs.map(getProduct).filter(Boolean) as Product[];
  const [leadPost, ...morePosts] = posts;

  return (
    <>
      <Hero />

      {/* C. Company introduction */}
      <section className="section" aria-labelledby="intro-title">
        <div className="container grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
              <Image src="/images/site/about-banner.jpg" alt="Assorted super seeds in stoneware bowls" fill sizes="(min-width:1024px) 40vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute -bottom-8 right-4 max-w-[15rem] rounded-2xl bg-forest p-6 text-ivory shadow-xl md:-right-8">
              <p className="font-display text-5xl text-gold-300">2012</p>
              <p className="mt-2 text-sm text-ivory/80">Incorporated in Jalore, Rajasthan</p>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeading eyebrow="Welcome to Super Foods" title={<span id="intro-title">Rooted in Rajasthan. Trusted for quality seeds.</span>} />
            <Reveal delay={0.05}>
              <p className="mt-7 font-display text-xl leading-relaxed text-forest-900 md:text-2xl">{about.intro}</p>
              <p className="mt-6 text-lg leading-relaxed text-charcoal-600">{about.commitment}</p>
            </Reveal>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-sand-300 pt-8 text-sm">
              <div><dt className="text-charcoal-500">Nature of Business</dt><dd className="mt-1 font-semibold text-charcoal">{company.natureOfBusiness}</dd></div>
              <div><dt className="text-charcoal-500">CEO</dt><dd className="mt-1 font-semibold text-charcoal">{company.ceo}</dd></div>
            </dl>
            <Link href="/about" className="btn-outline mt-10">Read More About Us <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* D. Product categories */}
      <section className="section bg-forest text-ivory" aria-labelledby="range-title">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading light eyebrow="Product Range" title={<span id="range-title">A complete range of super seeds</span>} intro="From quinoa and chia to flax, hemp, pumpkin and sunflower — explore every category we manufacture and supply." />
            <Link href="/products" className="btn-ghost-light shrink-0">View All Products <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((c, i) => (
              <Reveal as="li" key={c.slug} delay={i * 0.06}>
                <Link href={`/categories/${c.slug}`} className="group relative block aspect-[3/4] overflow-hidden rounded-[1.5rem] bg-forest-800">
                  <Image src={c.image} alt={c.name} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-cover opacity-90 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900 via-forest-900/30 to-transparent" aria-hidden />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-gold-300">{productsInCategory(c.slug).length} product{productsInCategory(c.slug).length === 1 ? "" : "s"}</p>
                    <h3 className="mt-2 flex items-center justify-between font-display text-2xl !text-ivory">
                      {c.name} <ArrowUpRight className="h-5 w-5 transition group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden />
                    </h3>
                    <p className="mt-1 text-sm text-ivory/70">{c.short}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Featured products */}
      <section className="section" aria-labelledby="featured-title">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Featured Products" title={<span id="featured-title">Featured from our range</span>} />
            <Link href="/products" className="link-arrow shrink-0">Browse all {categories.length} categories <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 4) * 0.05}><ProductCard product={p} /></Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* E. Why choose */}
      <section className="section bg-sand-100" aria-labelledby="why-title">
        <div className="container">
          <SectionHeading align="center" eyebrow="Why Choose Super Foods" title={<span id="why-title">Built on quality, freshness and transparency</span>} />
          <ul className="mt-16 grid gap-px overflow-hidden rounded-[1.5rem] border border-sand-300/80 bg-sand-300/80 sm:grid-cols-2 lg:grid-cols-3">
            {strengths.map((s, i) => (
              <Reveal as="li" key={s.title} delay={(i % 3) * 0.06} className="bg-ivory p-8 md:p-10">
                <s.icon className="h-8 w-8 text-olive" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 text-2xl">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-charcoal-600">{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* F. Quality assurance */}
      <section className="section" aria-labelledby="qa-title">
        <div className="container grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow="Quality Assurance" title={<span id="qa-title">Tested in-house before every dispatch</span>} />
            <Reveal delay={0.05}>
              <p className="mt-7 text-lg leading-relaxed text-charcoal-600">{about.quality}</p>
              <p className="mt-5 text-lg leading-relaxed text-charcoal-600">{about.team}</p>
            </Reveal>
            <ul className="mt-8 space-y-3 text-sm">
              {["FSSAI certification listed for Pumpkin Seeds and Kalonji Seeds", "Moisture, purity and storage details published on product pages", "Food safe, eco-friendly packaging like jute bags and PP bags, with packaging sizes listed per product"].map((t) => (
                <li key={t} className="flex gap-3"><ShieldCheck className="h-5 w-5 shrink-0 text-olive" aria-hidden /><span className="text-charcoal-600">{t}</span></li>
              ))}
            </ul>
            <Link href="/quality-assurance" className="btn-primary mt-10">Our Quality Commitment <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <Reveal className="grid grid-cols-2 gap-4 lg:col-span-6" delay={0.08}>
            <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-[1.5rem] bg-sand">
              <Image src="/images/site/qa-flax.jpg" alt="In-house seed grading and quality inspection" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-sand">
              <Image src="/images/products/pumpkin-seeds-gen.jpg" alt="Pumpkin seeds" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
            <div className="relative aspect-square overflow-hidden rounded-[1.5rem] bg-sand">
              <Image src="/images/products/white-sesame-seeds-gen.jpg" alt="White sesame seeds" fill sizes="(min-width:1024px) 22vw, 50vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* G. Testimonials */}
      <TestimonialSection />

      {/* H. Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading eyebrow="Latest Insights" title={<span id="blog-title">From the Super Foods blog</span>} />
            <Link href="/blog" className="link-arrow shrink-0">All {posts.length} articles <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            <div className="md:col-span-2 lg:col-span-3"><BlogCard post={leadPost} large /></div>
            {morePosts.slice(0, 3).map((p) => <BlogCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>

      {/* Catalogue strip */}
      <section className="pb-4" aria-labelledby="cat-title">
        <div className="container">
          <Link href="/catalogue" className="group flex flex-col items-start justify-between gap-6 rounded-[1.5rem] border border-sand-300 bg-sand-100 p-8 transition hover:border-forest md:flex-row md:items-center md:p-10">
            <div className="flex items-center gap-5">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-forest text-ivory"><BookOpen className="h-6 w-6" aria-hidden /></span>
              <div>
                <h2 id="cat-title" className="text-2xl md:text-3xl">Digital Product Catalogue</h2>
                <p className="mt-1 text-charcoal-600">Flip through our catalogue online or download the PDF.</p>
              </div>
            </div>
            <span className="link-arrow">View Catalogue <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
          </Link>
        </div>
      </section>

      {/* I. CTA */}
      <CTASection />
    </>
  );
}
