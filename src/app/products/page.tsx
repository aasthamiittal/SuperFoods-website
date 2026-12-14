import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import ProductExplorer from "@/components/ProductExplorer";
import CTASection from "@/components/CTASection";
import { categories, products, productsInCategory } from "@/data/products";
import { pageMetadata } from "@/lib/site";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Super Seeds Range — Quinoa, Chia, Sesame, Flax & Hemp",
  description:
    "Browse all 18 Super Foods products: black, brown & white chia, white sesame, black, red, white & organic quinoa, pumpkin, sunflower, alfalfa, flax, watermelon, kalonji, basil, hemp seeds, buckwheat hull and quinoa puffs.",
  path: "/products",
});

export default function ProductsPage() {
  const index = products.map((p) => ({
    slug: p.slug,
    name: p.name,
    category: p.category,
    text: [p.name, p.category, ...p.specs.map((s) => s.value), p.seo.keywords].join(" ").toLowerCase(),
  }));
  const cards = Object.fromEntries(products.map((p, i) => [p.slug, <ProductCard key={p.slug} product={p} priority={i < 4} />]));

  return (
    <>
      <PageHeader
        eyebrow="Super Seeds"
        title="Our product range"
        intro="Every product is manufactured, processed and supplied by Super Foods under the Quinoa GOLD brand. Filter by category or search by name and specification."
        crumbs={[{ name: "Products", path: "/products" }]}
      />
      <section className="container pb-24">
        <Suspense fallback={<ul className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-3 xl:grid-cols-4">{products.map((p) => <li key={p.slug}>{cards[p.slug]}</li>)}</ul>}>
          <ProductExplorer index={index} categories={categories.map(({ slug, name }) => ({ slug, name }))} cards={cards} />
        </Suspense>
        <nav aria-label="Product categories" className="mt-20 grid gap-4 border-t border-sand-300 pt-10 md:grid-cols-4">
          {categories.map((c) => (
            <Link key={c.slug} href={`/categories/${c.slug}`} className="rounded-2xl border border-sand-300 p-6 transition hover:border-forest">
              <p className="font-display text-xl text-forest-900">{c.name}</p>
              <p className="mt-1 text-sm text-charcoal-500">{productsInCategory(c.slug).length} products · {c.short}</p>
            </Link>
          ))}
        </nav>
      </section>
      <CTASection />
    </>
  );
}
