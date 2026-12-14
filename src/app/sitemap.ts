import type { MetadataRoute } from "next";
import { categories, products } from "@/data/products";
import { blogCategories, posts } from "@/data/blog";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string, priority: number, lastModified?: string): MetadataRoute.Sitemap[number] => ({ url: `${siteUrl}${path}`, priority, ...(lastModified ? { lastModified } : {}) });
  return [
    u("/", 1),
    ...["/about", "/products", "/quality-assurance", "/testimonials", "/contact", "/catalogue", "/blog"].map((p) => u(p, 0.8)),
    ...categories.map((c) => u(`/categories/${c.slug}`, 0.8)),
    ...products.map((p) => u(`/products/${p.slug}`, 0.9)),
    ...posts.map((p) => u(`/blog/${p.slug}`, 0.6, p.date)),
    ...blogCategories.map((c) => u(`/blog/category/${c.slug}`, 0.4)),
    u("/careers", 0.3),
    u("/site-map", 0.3),
  ];
}
