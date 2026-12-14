import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Breadcrumbs from "@/components/Breadcrumbs";
import BlogCard from "@/components/BlogCard";
import JsonLd from "@/components/JsonLd";
import CTASection from "@/components/CTASection";
import { formatDate, getPost, posts, readingTime, relatedPosts } from "@/data/blog";
import { products } from "@/data/products";
import { articleLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: `${p.excerpt}…`.slice(0, 158), path: `/blog/${p.slug}`, image: p.image, type: "article", publishedTime: p.date });
}

export default async function BlogPostPage({ params }: Params) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const i = posts.findIndex((p) => p.slug === post.slug);
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const mentioned = products.filter((p) => post.html.includes(`/products/${p.slug}"`));

  return (
    <>
      <JsonLd data={articleLd(post)} />
      <article>
        <header className="bg-sand-100">
          <div className="container max-w-4xl pb-12 pt-8 md:pb-16">
            <Breadcrumbs items={[{ name: "Blog", path: "/blog" }, { name: post.category, path: `/blog/category/${post.categorySlug}` }, { name: post.title, path: `/blog/${post.slug}` }]} />
            <Link href={`/blog/category/${post.categorySlug}`} className="eyebrow mt-10 hover:text-forest">{post.category}</Link>
            <h1 className="mt-5 text-display-lg">{post.title}</h1>
            <p className="mt-6 flex flex-wrap gap-x-3 text-sm text-charcoal-500">
              <span>Posted by Admin</span><span aria-hidden>·</span>
              <time dateTime={post.date}>{formatDate(post.date)}</time><span aria-hidden>·</span>
              <span>{readingTime(post.html)} min read</span>
            </p>
          </div>
        </header>
        <div className="container max-w-4xl">
          <div className="relative -mt-0 aspect-[16/9] overflow-hidden rounded-b-[2rem] bg-sand md:aspect-[2/1]">
            <Image src={post.image} alt={post.title} fill priority sizes="(min-width:1024px) 900px, 100vw" className="object-cover" />
          </div>
          <div className="article mx-auto max-w-prose py-14 md:py-20" dangerouslySetInnerHTML={{ __html: post.html }} />

          {mentioned.length > 0 && (
            <aside className="mx-auto mb-14 max-w-prose rounded-2xl border border-sand-300 bg-sand-100 p-6">
              <p className="label">Products in this article</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {mentioned.map((p) => <li key={p.slug}><Link href={`/products/${p.slug}`} className="inline-flex rounded-full bg-forest px-4 py-2 text-sm font-medium text-ivory hover:bg-forest-900">{p.name}</Link></li>)}
              </ul>
            </aside>
          )}

          <nav aria-label="More articles" className="mx-auto grid max-w-prose gap-4 border-t border-sand-300 py-10 sm:grid-cols-2">
            {older ? <Link href={`/blog/${older.slug}`} className="group"><span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-500"><ArrowLeft className="h-3.5 w-3.5" /> Previous post</span><span className="mt-2 block font-display text-lg text-forest-900 group-hover:text-olive-700">{older.title}</span></Link> : <span />}
            {newer && <Link href={`/blog/${newer.slug}`} className="group sm:text-right"><span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal-500 sm:justify-end">Next post <ArrowRight className="h-3.5 w-3.5" /></span><span className="mt-2 block font-display text-lg text-forest-900 group-hover:text-olive-700">{newer.title}</span></Link>}
          </nav>
        </div>
      </article>

      <section className="section bg-sand-100" aria-labelledby="related">
        <div className="container">
          <h2 id="related" className="text-display-md">Related articles</h2>
          <div className="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-3">
            {relatedPosts(post).map((p) => <BlogCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
