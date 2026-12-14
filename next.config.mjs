import { readFileSync } from "node:fs";

const products = JSON.parse(readFileSync(new URL("./src/data/products.json", import.meta.url), "utf8"));
const posts = JSON.parse(readFileSync(new URL("./src/data/blog-posts.json", import.meta.url), "utf8"));

/** Legacy (.htm) URLs → new clean URLs. All issued as HTTP 301 to preserve SEO equity. */
const legacy = [
  ["/index.htm", "/"],
  ["/about-us.htm", "/about"],
  ["/agro-seeds.htm", "/products"],
  ["/products.rss", "/products"],
  ["/chia-seeds.htm", "/categories/chia-seeds"],
  ["/sesame-seeds.htm", "/categories/sesame-seeds"],
  ["/quinoa-seeds.htm", "/categories/quinoa-seeds"],
  ["/black-sesame-seeds.htm", "/categories/sesame-seeds"],
  ["/testimonials.htm", "/testimonials"],
  ["/testimonials-inner-2.htm", "/testimonials"],
  ["/contact-us.htm", "/contact"],
  ["/enquiry-form-10019.htm", "/contact"],
  ["/Flipbook.htm", "/catalogue"],
  ["/flipbook.htm", "/catalogue"],
  ["/flip-pdf-9919.pdf", "/catalogue/super-foods-catalogue.pdf"],
  ["/current-jobs.htm", "/careers"],
  ["/sitemap.htm", "/site-map"],
  ["/blog/rssfeed.rss", "/blog"],
  ["/blog/index.htm", "/blog"],
  ...products.map((p) => [`/${p.slug}.htm`, `/products/${p.slug}`]),
  ...posts.map((p) => [p.legacyPath, `/blog/${p.slug}`]),
  ...[...new Set(posts.map((p) => p.categorySlug))].map((c) => [`/blog/${c}.htm`, `/blog/category/${c}`]),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 828, 1080, 1280, 1600, 1920],
  },
  async redirects() {
    return legacy.map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
};

export default nextConfig;
