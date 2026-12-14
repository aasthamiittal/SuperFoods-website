import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FlaskConical, Users, Factory } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { about, company, companyFacts } from "@/data/company";
import { categories, productsInCategory } from "@/data/products";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "About Us — Seed Manufacturer in Jalore since 2012",
  description:
    "Super Foods is a manufacturer, processor, exporter and supplier of quinoa, chia, flax, hemp, pumpkin and sunflower seeds, incorporated in 2012 in Jalore, Rajasthan. Meet our team and quality approach.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About Us" title={<>Super seeds from the heart of <em className="font-light italic text-olive-700">Rajasthan.</em></>} intro={about.intro} crumbs={[{ name: "About Us", path: "/about" }]} />

      <section className="relative">
        <div className="container -mt-px">
          <Reveal className="relative aspect-[10/3] min-h-[220px] overflow-hidden rounded-b-[2rem] bg-sand md:min-h-[320px]">
            <Image src="/images/site/about-banner.jpg" alt="Assorted super seeds by Super Foods" fill priority sizes="100vw" className="object-cover" />
          </Reveal>
        </div>
      </section>

      <section className="section" aria-labelledby="story">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Who we are</p>
            <h2 id="story" className="mt-4 text-display-md">Fresh, safe and transparent — since 2012.</h2>
          </div>
          <div className="space-y-6 text-lg leading-relaxed text-charcoal-600 lg:col-span-7 lg:col-start-6">
            <p className="font-display text-2xl leading-relaxed text-forest-900">{about.commitment}</p>
            <p>{about.staff}</p>
          </div>
        </div>
      </section>

      <section className="section bg-sand-100" aria-labelledby="facts-title">
        <div className="container grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="eyebrow">Company Profile</p>
            <h2 id="facts-title" className="mt-4 text-display-md">At a glance</h2>
            <p className="mt-4 text-charcoal-600">Manufacturing at {company.manufacturingAddress.full}. Head office at {company.headOffice.full}.</p>
          </div>
          <dl className="grid gap-px overflow-hidden rounded-2xl border border-sand-300 bg-sand-300 sm:grid-cols-2 lg:col-span-7">
            {companyFacts.map((f) => (
              <div key={f.label} className="bg-ivory p-6">
                <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-olive-700">{f.label}</dt>
                <dd className="mt-2 font-display text-xl text-forest-900">{f.value}</dd>
              </div>
            ))}
            <div className="bg-ivory p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-olive-700">Brand</dt>
              <dd className="mt-2 font-display text-xl text-forest-900">{company.brand}</dd>
            </div>
            <div className="bg-ivory p-6">
              <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-olive-700">Location</dt>
              <dd className="mt-2 font-display text-xl text-forest-900">Jalore, Rajasthan, India</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="pillars">
        <div className="container">
          <h2 id="pillars" className="sr-only">Our team and quality</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {[
              { icon: Users, title: "Our Team", text: about.team },
              { icon: FlaskConical, title: "Quality Assurance", text: about.quality, link: "/quality-assurance" },
              { icon: Factory, title: "Manufacturing", text: `Super Foods manufactures and processes seeds at its unit in ${company.manufacturingAddress.full}, operating as ${company.natureOfBusiness.toLowerCase()}.` },
            ].map((b, i) => (
              <Reveal key={b.title} delay={i * 0.06} className="flex flex-col rounded-[1.5rem] border border-sand-300 p-8 md:p-10">
                <b.icon className="h-9 w-9 text-olive" strokeWidth={1.4} aria-hidden />
                <h3 className="mt-6 text-2xl">{b.title}</h3>
                <p className="mt-4 flex-1 leading-relaxed text-charcoal-600">{b.text}</p>
                {b.link && <Link href={b.link} className="link-arrow mt-6">Learn more <ArrowRight className="h-4 w-4" /></Link>}
              </Reveal>
            ))}
          </div>
          <p className="mt-12 text-center font-display text-2xl text-forest-900">{about.closing}</p>
        </div>
      </section>

      <section className="section bg-forest text-ivory" aria-labelledby="what-we-supply">
        <div className="container">
          <p className="eyebrow eyebrow-light">What we supply</p>
          <h2 id="what-we-supply" className="mt-4 text-display-md !text-ivory">Our Super Seeds</h2>
          <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {categories.map((c) => (
              <div key={c.slug}>
                <Link href={`/categories/${c.slug}`} className="font-display text-xl text-gold-300 hover:underline">{c.name}</Link>
                <ul className="mt-4 space-y-2 text-sm text-ivory/75">
                  {productsInCategory(c.slug).map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`} className="hover:text-ivory">{p.name}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
