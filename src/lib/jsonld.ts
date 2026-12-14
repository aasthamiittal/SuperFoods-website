import { company } from "@/data/company";
import type { Product } from "@/data/products";
import type { BlogPost } from "@/data/blog";
import { absoluteUrl, siteUrl } from "./site";

const address = (a: typeof company.manufacturingAddress) => ({
  "@type": "PostalAddress",
  streetAddress: a.street,
  addressLocality: a.locality,
  addressRegion: a.region,
  postalCode: a.postalCode,
  addressCountry: "IN",
});

export const organizationLd = () => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${siteUrl}/#organization`,
  name: company.legalName,
  url: siteUrl,
  logo: absoluteUrl("/images/site/logo.png"),
  foundingDate: company.established,
  email: company.email,
  telephone: company.phones[0],
  address: address(company.manufacturingAddress),
  taxID: company.gst,
  brand: { "@type": "Brand", name: company.brand },
  sameAs: company.profiles.map((p) => p.href),
  contactPoint: company.phones.map((t) => ({ "@type": "ContactPoint", telephone: t, contactType: "sales", areaServed: "Worldwide" })),
});

export const breadcrumbLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
});

/** Product schema using only visible, verified data. Price ranges are published as AggregateOffer (INR). */
export function productLd(p: Product) {
  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    url: absoluteUrl(`/products/${p.slug}`),
    image: p.images.map(absoluteUrl),
    description: p.description[0] ?? p.seo.legacyDescription,
    brand: { "@type": "Brand", name: company.brand },
    manufacturer: { "@id": `${siteUrl}/#organization` },
    additionalProperty: p.specs.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
  };
  if (p.price) {
    const [low, high] = p.price.range.replace("₹", "").split("-").map((n) => n.trim());
    ld.offers = { "@type": "AggregateOffer", priceCurrency: "INR", lowPrice: low, highPrice: high ?? low, offerCount: 1, seller: { "@id": `${siteUrl}/#organization` } };
  }
  return ld;
}

export const articleLd = (post: BlogPost) => ({
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: post.title,
  image: [absoluteUrl(post.image)],
  datePublished: post.date,
  author: { "@type": "Organization", name: "Admin, Super Foods" },
  publisher: { "@id": `${siteUrl}/#organization` },
  mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
  articleSection: post.category,
});
