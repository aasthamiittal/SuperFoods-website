import Image from "next/image";
import Link from "next/link";
import { ArrowRight, FlaskConical, ShieldCheck, ClipboardList, Package } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import Reveal from "@/components/Reveal";
import CTASection from "@/components/CTASection";
import { about } from "@/data/company";
import { products } from "@/data/products";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Quality Assurance — In-house Quality Testing",
  description:
    "Super Foods has in-house quality analysts who perform quality tests so that every product is of good quality and meets international standard quality. See published certifications and specifications.",
  path: "/quality-assurance",
});

const QA_LABELS = ["certification", "grade standard", "grade", "quality", "moisture", "purity", "storage instruction", "storage instructions", "shelf life", "drying process"];

export default function QualityPage() {
  const rows = products
    .map((p) => ({ p, specs: p.specs.filter((s) => QA_LABELS.includes(s.label.toLowerCase())) }))
    .filter((r) => r.specs.length);
  const certified = products.filter((p) => p.specs.some((s) => s.label.toLowerCase() === "certification"));

  return (
    <>
      <PageHeader eyebrow="Quality Assurance" title="Quality you can verify." intro={about.quality} crumbs={[{ name: "Quality Assurance", path: "/quality-assurance" }]} />

      <section className="section" aria-labelledby="approach">
        <div className="container grid gap-14 lg:grid-cols-12 lg:items-center">
          <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-sand lg:col-span-6">
            <Image src="/images/site/qa-flax.jpg" alt="Flax and chia seed grading inspection" fill sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
          <div className="lg:col-span-5 lg:col-start-8">
            <p className="eyebrow">Our approach</p>
            <h2 id="approach" className="mt-4 text-display-md">In-house analysts. Experienced people.</h2>
            <p className="mt-6 text-lg leading-relaxed text-charcoal-600">{about.team}</p>
            <ul className="mt-8 space-y-4">
              {[
                { icon: FlaskConical, t: "Quality tests performed in-house by our quality analysts." },
                { icon: ShieldCheck, t: "All our products are safe for consumption and are fresh." },
                { icon: ClipboardList, t: "Transparent business policies — every product detail shared before you deal with us." },
                { icon: Package, t: "Food safe and eco-friendly packaging like jute bags and PP bags." },
              ].map(({ icon: I, t }) => (
                <li key={t} className="flex gap-4"><I className="h-6 w-6 shrink-0 text-olive" strokeWidth={1.5} aria-hidden /><span className="text-charcoal-600">{t}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section bg-sand-100" aria-labelledby="certs">
        <div className="container">
          <div className="max-w-3xl">
            <p className="eyebrow">Certifications</p>
            <h2 id="certs" className="mt-4 text-display-md">Published certifications</h2>
            <p className="mt-4 text-charcoal-600">The following certifications are listed in our product specifications. For certificates, lab reports or documentation for a specific shipment, please contact us.</p>
          </div>
          <ul className="mt-10 grid gap-4 md:grid-cols-2">
            {certified.map((p) => (
              <li key={p.slug}>
                <Link href={`/products/${p.slug}`} className="flex items-center justify-between rounded-2xl border border-sand-300 bg-ivory p-6 transition hover:border-forest">
                  <span><span className="block font-display text-xl text-forest-900">{p.name}</span><span className="text-sm text-charcoal-500">{p.specs.find((s) => s.label.toLowerCase() === "certification")?.value}</span></span>
                  <ShieldCheck className="h-8 w-8 text-gold" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="spec-table">
        <div className="container">
          <p className="eyebrow">Published quality parameters</p>
          <h2 id="spec-table" className="mt-4 text-display-md">Quality data by product</h2>
          <div className="mt-10 overflow-x-auto rounded-2xl border border-sand-300">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-forest text-ivory">
                <tr><th scope="col" className="px-5 py-4 font-semibold">Product</th><th scope="col" className="px-5 py-4 font-semibold">Published parameters</th></tr>
              </thead>
              <tbody className="divide-y divide-sand-300">
                {rows.map(({ p, specs }) => (
                  <tr key={p.slug} className="bg-ivory odd:bg-sand-100/50">
                    <th scope="row" className="px-5 py-4 align-top font-semibold text-forest-900"><Link href={`/products/${p.slug}`} className="hover:underline">{p.name}</Link></th>
                    <td className="px-5 py-4 text-charcoal-600">{specs.map((s) => <span key={s.label} className="mr-5 inline-block"><span className="text-charcoal-500">{s.label}:</span> <span className="font-medium text-charcoal">{s.value}</span></span>)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/contact#enquiry" className="btn-primary mt-10">Request documentation <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
      <CTASection />
    </>
  );
}
