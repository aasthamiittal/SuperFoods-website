import raw from "./blog-posts.json";

export type BlogPost = {
  slug: string;
  legacyPath: string;
  title: string;
  date: string;
  category: string;
  categorySlug: string;
  image: string;
  excerpt: string;
  html: string;
};

export const posts = (raw as BlogPost[]).sort((a, b) => b.date.localeCompare(a.date));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const blogCategories = Array.from(
  posts.reduce((m, p) => m.set(p.categorySlug, { slug: p.categorySlug, name: p.category, count: (m.get(p.categorySlug)?.count ?? 0) + 1 }), new Map<string, { slug: string; name: string; count: number }>()).values(),
);

export const readingTime = (html: string) => Math.max(1, Math.round(html.replace(/<[^>]+>/g, " ").split(/\s+/).length / 200));

export const formatDate = (iso: string) =>
  new Date(iso + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Related posts: same category first, then most recent. */
export function relatedPosts(post: BlogPost, n = 3) {
  const same = posts.filter((p) => p.slug !== post.slug && p.categorySlug === post.categorySlug);
  const rest = posts.filter((p) => p.slug !== post.slug && p.categorySlug !== post.categorySlug);
  return [...same, ...rest].slice(0, n);
}
