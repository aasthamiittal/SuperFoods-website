import Image from "next/image";
import Link from "next/link";
import { type BlogPost, formatDate, readingTime } from "@/data/blog";

export default function BlogCard({ post, large = false }: { post: BlogPost; large?: boolean }) {
  return (
    <article className={`group flex h-full flex-col ${large ? "md:col-span-2 md:grid md:grid-cols-2 md:gap-10" : ""}`}>
      <Link href={`/blog/${post.slug}`} className={`relative block overflow-hidden rounded-[1.25rem] bg-sand ${large ? "aspect-[4/3] md:aspect-auto md:min-h-[22rem]" : "aspect-[16/11]"}`} tabIndex={-1} aria-hidden>
        <Image src={post.image} alt="" fill sizes={large ? "(min-width:768px) 45vw, 100vw" : "(min-width:1024px) 30vw, (min-width:768px) 45vw, 100vw"} className="object-cover transition duration-700 group-hover:scale-105" />
      </Link>
      <div className={`flex flex-1 flex-col ${large ? "justify-center pt-6 md:pt-0" : "pt-5"}`}>
        <p className="flex items-center gap-3 text-xs font-medium text-charcoal-500">
          <Link href={`/blog/category/${post.categorySlug}`} className="font-semibold uppercase tracking-[0.12em] text-olive-700 hover:underline">{post.category}</Link>
          <span aria-hidden>·</span>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden>·</span>
          <span>{readingTime(post.html)} min read</span>
        </p>
        <h3 className={`mt-3 ${large ? "text-display-md" : "text-xl leading-snug"}`}>
          <Link href={`/blog/${post.slug}`} className="hover:text-olive-700">{post.title}</Link>
        </h3>
        <p className={`mt-3 text-charcoal-500 ${large ? "text-lg leading-relaxed" : "line-clamp-3 text-sm leading-relaxed"}`}>{post.excerpt}…</p>
        <Link href={`/blog/${post.slug}`} className="link-arrow mt-5">Read More<span className="sr-only">: {post.title}</span></Link>
      </div>
    </article>
  );
}
