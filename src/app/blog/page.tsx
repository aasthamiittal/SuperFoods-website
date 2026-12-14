import PageHeader from "@/components/PageHeader";
import BlogCard from "@/components/BlogCard";
import BlogExplorer from "@/components/BlogExplorer";
import CTASection from "@/components/CTASection";
import { blogCategories, posts } from "@/data/blog";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Blog — Super Seeds Benefits & Insights",
  description: "Articles from Super Foods on the benefits and uses of chia, quinoa, sesame, sunflower, flax, hemp and alfalfa seeds.",
  path: "/blog",
});

export default function BlogPage() {
  const [lead] = posts;
  const index = posts.map((p) => ({ slug: p.slug, categorySlug: p.categorySlug, text: `${p.title} ${p.category} ${p.html.replace(/<[^>]+>/g, " ")}`.toLowerCase() }));
  const cards = Object.fromEntries(posts.map((p) => [p.slug, <BlogCard key={p.slug} post={p} />]));
  return (
    <>
      <PageHeader eyebrow="Blog" title="Insights on super seeds" intro="Nutrition, everyday uses and trade insights from the Super Foods team." crumbs={[{ name: "Blog", path: "/blog" }]} />
      <section className="container pt-16 md:pt-20">
        <p className="eyebrow">Latest article</p>
        <div className="mt-6 grid md:grid-cols-2"><BlogCard post={lead} large /></div>
      </section>
      <section className="container py-20">
        <h2 className="mb-10 text-display-md">All articles</h2>
        <BlogExplorer index={index} cards={cards} categories={blogCategories} />
      </section>
      <CTASection />
    </>
  );
}
