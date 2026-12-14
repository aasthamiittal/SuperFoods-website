import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import BlogCard from "@/components/BlogCard";
import BlogExplorer from "@/components/BlogExplorer";
import { blogCategories, posts } from "@/data/blog";
import { pageMetadata } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => blogCategories.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const c = blogCategories.find((x) => x.slug === slug);
  if (!c) return {};
  return pageMetadata({ title: `${c.name} — Blog Articles`, description: `Articles about ${c.name.toLowerCase()} from the Super Foods blog: benefits, uses and buying insights.`, path: `/blog/category/${c.slug}` });
}

export default async function BlogCategoryPage({ params }: Params) {
  const { slug } = await params;
  const c = blogCategories.find((x) => x.slug === slug);
  if (!c) notFound();
  const list = posts.filter((p) => p.categorySlug === slug);
  const index = list.map((p) => ({ slug: p.slug, categorySlug: p.categorySlug, text: `${p.title} ${p.html.replace(/<[^>]+>/g, " ")}`.toLowerCase() }));
  const cards = Object.fromEntries(list.map((p) => [p.slug, <BlogCard key={p.slug} post={p} />]));
  return (
    <>
      <PageHeader eyebrow="Blog Category" title={c.name} intro={`${c.count} article${c.count > 1 ? "s" : ""}`} crumbs={[{ name: "Blog", path: "/blog" }, { name: c.name, path: `/blog/category/${c.slug}` }]} />
      <section className="container py-16 md:py-20">
        <BlogExplorer index={index} cards={cards} categories={blogCategories} activeCategory={slug} />
      </section>
    </>
  );
}
