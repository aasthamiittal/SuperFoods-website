import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowRight, MessageCircle, Phone, BadgeCheck, Download } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProductGallery from "@/components/ProductGallery";
import ProductCard from "@/components/ProductCard";
import JsonLd from "@/components/JsonLd";
import CTASection from "@/components/CTASection";
import { getCategory, getProduct, products, productsInCategory, specValue } from "@/data/products";
import { posts } from "@/data/blog";
import { company, telHref } from "@/data/company";
import { productLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return pageMetadata({
    title: `${p.name} Manufacturer & Exporter, Jalore`,
    description: p.seo.legacyDescription,
    path: `/products/${p.slug}`,
    image: p.images[0],
  });
}

/** Keywords used to link a product to the blog posts that discuss it. */
const topic = (slug: string) => slug.replace(/^(black|brown|white|red|organic)-/, "").replace(/-seeds$|-hull$|-puffs$/, "");

export default async function ProductPage({ params }: Params) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const cat = getCategory(p.category)!;
  const brand = specValue(p, "Brand Name");
  const specs = p.specs.filter((s) => s.label !== "Brand Name");
  const related = [...productsInCategory(p.category), ...products].filter((x, i, a) => x.slug !== p.slug && a.findIndex((y) => y.slug === x.slug) === i).slice(0, 4);
  const t = topic(p.slug);
  const articles = posts.filter((b) => b.title.toLowerCase().includes(t) || b.categorySlug.includes(t)).slice(0, 3);
  const waText = encodeURIComponent(`Hello! I am interested in ${p.name} from your website https://www.superfoodsindia.co.in/products/${p.slug}`);

  return (
    <>
      <JsonLd data={productLd(p)} />
      <section className="bg-ivory">
        <div className="container pb-16 pt-8 md:pb-24">
          <Breadcrumbs items={[{ name: "Products", path: "/products" }, { name: cat.name, path: `/categories/${cat.slug}` }, { name: p.name, path: `/products/${p.slug}` }]} />
          <div className="mt-8 grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6"><ProductGallery images={p.images} name={p.name} /></div>
            <div className="lg:col-span-6 lg:pt-6">
              <Link href={`/categories/${cat.slug}`} className="eyebrow hover:text-forest">{cat.name}</Link>
              <h1 className="mt-4 text-display-lg">{p.name}</h1>
              {brand && <p className="mt-4 inline-flex items-center gap-2 text-sm text-charcoal-600"><BadgeCheck className="h-4 w-4 text-gold" aria-hidden /> Brand: <span className="font-semibold text-charcoal">{brand}</span></p>}

              {(p.price || p.moq) && (
                <dl className="mt-8 grid grid-cols-2 overflow-hidden rounded-2xl border border-sand-300">
                  {p.price && (
                    <div className="bg-forest p-5 text-ivory">
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-gold-300">Price</dt>
                      <dd className="mt-1 font-display text-3xl">{p.price.range}</dd>
                      <dd className="text-sm text-ivory/70">{p.price.unit}</dd>
                    </div>
                  )}
                  {p.moq && (
                    <div className={`p-5 ${p.price ? "bg-sand-100" : "col-span-2 bg-sand-100"}`}>
                      <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-olive-700">Minimum Order (MOQ)</dt>
                      <dd className="mt-1 font-display text-3xl text-forest-900">{p.moq}</dd>
                    </div>
                  )}
                </dl>
              )}
              {p.price && <p className="mt-2 text-xs text-charcoal-500">Indicative price range as listed. Final pricing depends on quantity, packaging and destination.</p>}

              {p.description[0] && <p className="mt-8 text-lg leading-relaxed text-charcoal-600">{p.description[0]}</p>}
              {!p.description.length && <p className="mt-8 text-lg leading-relaxed text-charcoal-600">{p.seo.legacyDescription}</p>}

              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <Link href={`/contact?product=${p.slug}#enquiry`} className="btn-primary">Request Product Quote <ArrowRight className="h-4 w-4" /></Link>
                <a href={`https://api.whatsapp.com/send?phone=919057901019&text=${waText}`} target="_blank" rel="noopener noreferrer" className="btn-outline"><MessageCircle className="h-4 w-4" /> WhatsApp</a>
                <a href={telHref(company.phones[0])} className="btn-outline"><Phone className="h-4 w-4" /> Call</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-sand-300/70 bg-sand-100 py-16 md:py-24" aria-labelledby="spec-title">
        <div className="container grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow">Specifications</p>
            <h2 id="spec-title" className="mt-4 text-display-md">Product details</h2>
            <p className="mt-4 text-charcoal-600">Specifications as published by Super Foods for {p.name}. Contact us for lab reports or custom packaging.</p>
            <a href="/catalogue/super-foods-catalogue.pdf" download className="link-arrow mt-6"><Download className="h-4 w-4" /> Download catalogue (PDF)</a>
          </div>
          <div className="lg:col-span-8">
            <dl className="divide-y divide-sand-300 overflow-hidden rounded-2xl border border-sand-300 bg-ivory">
              {specs.map((s) => (
                <div key={s.label} className="grid grid-cols-5 gap-4 px-5 py-4 md:px-7">
                  <dt className="col-span-2 text-sm font-medium text-charcoal-500">{s.label}</dt>
                  <dd className="col-span-3 text-sm font-semibold text-charcoal">{s.value}</dd>
                </div>
              ))}
              {brand && (
                <div className="grid grid-cols-5 gap-4 px-5 py-4 md:px-7">
                  <dt className="col-span-2 text-sm font-medium text-charcoal-500">Brand Name</dt>
                  <dd className="col-span-3 text-sm font-semibold text-charcoal">{brand}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
      </section>

      {p.description.length > 1 && (
        <section className="section" aria-labelledby="about-product">
          <div className="container grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><p className="eyebrow">About this product</p><h2 id="about-product" className="mt-4 text-display-md">{p.name} from Super Foods</h2></div>
            <div className="space-y-5 text-lg leading-relaxed text-charcoal-600 lg:col-span-8">
              {p.description.slice(1).map((d, i) => <p key={i}>{d}</p>)}
            </div>
          </div>
        </section>
      )}

      {articles.length > 0 && (
        <section className="container pb-8 pt-4" aria-labelledby="reading">
          <h2 id="reading" className="text-2xl">Further reading</h2>
          <ul className="mt-4 divide-y divide-sand-300 border-y border-sand-300">
            {articles.map((a) => (
              <li key={a.slug}><Link href={`/blog/${a.slug}`} className="flex items-center justify-between gap-4 py-4 text-charcoal-600 hover:text-forest"><span className="font-medium">{a.title}</span><ArrowRight className="h-4 w-4 shrink-0" aria-hidden /></Link></li>
            ))}
          </ul>
        </section>
      )}

      <section className="section" aria-labelledby="related-title">
        <div className="container">
          <h2 id="related-title" className="text-display-md">Explore more products</h2>
          <ul className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:gap-x-6 lg:grid-cols-4">
            {related.map((r) => <li key={r.slug}><ProductCard product={r} /></li>)}
          </ul>
        </div>
      </section>
      <CTASection title={`Request a quote for ${p.name}`} />
    </>
  );
}
