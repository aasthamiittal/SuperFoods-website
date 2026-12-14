import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import CTASection from "@/components/CTASection";
import { categories, getCategory, productsInCategory } from "@/data/products";
import { pageMetadata } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ slug: c.slug }));

const descriptions: Record<string, string> = {
  "chia-seeds": "Black, brown and white chia seeds from Super Foods, Jalore — Quinoa GOLD brand. View prices, MOQ, shelf life and packaging, and request a bulk quote.",
  "quinoa-seeds": "White, red, black and organic quinoa seeds from Super Foods, Jalore — Quinoa GOLD brand. Moisture, packaging and specifications for bulk buyers.",
  "sesame-seeds": "White sesame seeds from Super Foods, Jalore, Rajasthan — price, MOQ, moisture, shelf life and packaging details. Request a bulk quote.",
  "other-super-seeds": "Pumpkin, sunflower, alfalfa, flax, watermelon, kalonji, basil and hemp seeds, buckwheat hull and quinoa puffs from Super Foods, Jalore.",
};

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const c = getCategory((await params).slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.name} Manufacturer & Exporter`, description: descriptions[c.slug], path: `/categories/${c.slug}`, image: c.image });
}

export default async function CategoryPage({ params }: Params) {
  const c = getCategory((await params).slug);
  if (!c) notFound();
  const items = productsInCategory(c.slug);
  return (
    <>
      <PageHeader
        eyebrow="Product Category"
        title={c.name}
        intro={`${items.length} product${items.length > 1 ? "s" : ""} · ${c.short}`}
        crumbs={[{ name: "Products", path: "/products" }, { name: c.name, path: `/categories/${c.slug}` }]}
      >
        <nav aria-label="Other categories" className="mt-10 flex flex-wrap gap-2">
          {categories.map((o) => (
            <Link key={o.slug} href={`/categories/${o.slug}`} aria-current={o.slug === c.slug ? "page" : undefined} className={`rounded-full border px-4 py-2 text-sm ${o.slug === c.slug ? "border-forest bg-forest text-ivory" : "border-sand-300 bg-ivory text-charcoal-600 hover:border-forest"}`}>{o.name}</Link>
          ))}
        </nav>
      </PageHeader>
      <section className="container py-16 md:py-24">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
          {items.map((p, i) => <li key={p.slug}><ProductCard product={p} priority={i < 4} /></li>)}
        </ul>
      </section>
      <CTASection title={`Need ${c.name.toLowerCase()} in bulk?`} />
    </>
  );
}
