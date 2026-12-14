import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { categories, productsInCategory } from "@/data/products";
import { posts } from "@/data/blog";
import { footerLinks } from "@/data/navigation";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({ title: "Site Map", description: "All pages on the Super Foods website: products, categories, blog articles, company information and contact.", path: "/site-map" });

export default function SiteMapPage() {
  return (
    <>
      <PageHeader eyebrow="Site Map" title="Every page, in one place" crumbs={[{ name: "Site Map", path: "/site-map" }]} />
      <section className="container grid gap-12 py-20 md:grid-cols-3">
        <div>
          <h2 className="text-2xl">Company</h2>
          <ul className="mt-4 space-y-2"><li><Link href="/" className="hover:underline">Home</Link></li>{footerLinks.map((l) => <li key={l.href}><Link href={l.href} className="hover:underline">{l.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2 className="text-2xl">Products</h2>
          {categories.map((c) => (
            <div key={c.slug} className="mt-4">
              <Link href={`/categories/${c.slug}`} className="font-semibold text-forest hover:underline">{c.name}</Link>
              <ul className="mt-2 space-y-1.5 pl-4 text-charcoal-600">{productsInCategory(c.slug).map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`} className="hover:underline">{p.name}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div>
          <h2 className="text-2xl">Blog</h2>
          <ul className="mt-4 space-y-2 text-charcoal-600">{posts.map((p) => <li key={p.slug}><Link href={`/blog/${p.slug}`} className="hover:underline">{p.title}</Link></li>)}</ul>
        </div>
      </section>
    </>
  );
}
