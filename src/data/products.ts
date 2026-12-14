import raw from "./products.json";

export type Spec = { label: string; value: string };
export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  legacyId: string;
  price: { range: string; unit: string } | null;
  moq: string | null;
  images: string[];
  specs: Spec[];
  description: string[];
  seo: { legacyTitle: string; legacyDescription: string; keywords: string };
};

export type CategorySlug = "chia-seeds" | "sesame-seeds" | "quinoa-seeds" | "other-super-seeds";

export type Category = { slug: CategorySlug; name: string; short: string; image: string; legacyPath?: string };

/** Category structure mirrors the legacy "Super Seeds" hierarchy. */
export const categories: Category[] = [
  { slug: "chia-seeds", name: "Chia Seeds", short: "Black, brown and white chia", image: "/images/site/qa-flax.jpg", legacyPath: "/chia-seeds.htm" },
  { slug: "quinoa-seeds", name: "Quinoa Seeds", short: "White, red, black and organic quinoa", image: "/images/products/black-quinoa-seeds-gen.jpg", legacyPath: "/quinoa-seeds.htm" },
  { slug: "sesame-seeds", name: "Sesame Seeds", short: "White sesame seeds", image: "/images/products/white-sesame-seeds-gen.jpg", legacyPath: "/sesame-seeds.htm" },
  { slug: "other-super-seeds", name: "Other Super Seeds", short: "Pumpkin, sunflower, flax, hemp and more", image: "/images/products/pumpkin-seeds-gen.jpg" },
];

export const products = raw as Product[];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const productsInCategory = (slug: CategorySlug) => products.filter((p) => p.category === slug);
export const productByLegacyId = (id: string) => products.find((p) => p.legacyId === id);

/** Specs are shown in the main table except Brand, which is surfaced separately. */
export const specValue = (p: Product, label: string) => p.specs.find((s) => s.label.toLowerCase() === label.toLowerCase())?.value;

/** Short summary for cards: first sentence of original copy, else the original page meta description. */
export function productSummary(p: Product): string {
  const src = p.description[0] ?? p.seo.legacyDescription;
  const first = src.split(/(?<=\.)\s/)[0];
  return first.length > 170 ? first.slice(0, 167).trimEnd() + "…" : first;
}

/** Highlights for cards: a few distinctive, verified spec values. */
export function productHighlights(p: Product, max = 3): Spec[] {
  const skip = new Set(["business type", "brand name", "country of origin", "type", "price", "part", "form"]);
  return p.specs.filter((s) => !skip.has(s.label.toLowerCase())).slice(0, max);
}

/** Featured on the home page — the same eight shown in the legacy "Product Range". */
export const featuredSlugs = [
  "organic-quinoa-seeds",
  "black-quinoa-seeds",
  "flax-seeds",
  "hemp-seeds",
  "pumpkin-seeds",
  "sunflower-seeds",
  "white-sesame-seeds",
  "alfalfa-seeds",
];
