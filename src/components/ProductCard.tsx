import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { type Product, getCategory, productHighlights, productSummary } from "@/data/products";

export default function ProductCard({ product: p, priority = false }: { product: Product; priority?: boolean }) {
  const cat = getCategory(p.category);
  return (
    <article className="group relative flex h-full flex-col">
      <Link href={`/products/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden rounded-[1.25rem] bg-sand" aria-label={`View details: ${p.name}`}>
        <Image
          src={p.images[0]}
          alt={`${p.name} — Super Foods, Quinoa GOLD`}
          fill
          priority={priority}
          sizes="(min-width:1280px) 300px, (min-width:768px) 33vw, 50vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
        />
        <span className="absolute left-3 top-3 rounded-full bg-ivory/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-forest backdrop-blur">{cat?.name}</span>
        <span className="absolute bottom-3 right-3 grid h-10 w-10 translate-y-2 place-items-center rounded-full bg-forest text-ivory opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" aria-hidden />
        </span>
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <h3 className="text-xl md:text-[1.35rem]">
          <Link href={`/products/${p.slug}`} className="hover:text-olive-700">{p.name}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-charcoal-500">{productSummary(p)}</p>
        <dl className="mt-4 flex flex-wrap gap-1.5 text-[0.72rem]">
          {p.price && <div className="rounded-full bg-forest-50 px-2.5 py-1 font-semibold text-forest"><dt className="sr-only">Price</dt><dd>{p.price.range} {p.price.unit.replace("per ", "/ ")}</dd></div>}
          {p.moq && <div className="rounded-full bg-sand-100 px-2.5 py-1 text-charcoal-600"><dt className="inline">MOQ </dt><dd className="inline font-semibold">{p.moq}</dd></div>}
          {!p.price && productHighlights(p, 2).map((s) => (
            <div key={s.label} className="rounded-full bg-sand-100 px-2.5 py-1 text-charcoal-600"><dt className="sr-only">{s.label}</dt><dd>{s.value}</dd></div>
          ))}
        </dl>
        <div className="mt-auto flex items-center gap-4 pt-5">
          <Link href={`/products/${p.slug}`} className="text-sm font-semibold text-forest underline decoration-gold/60 underline-offset-[6px] hover:decoration-forest">View Details</Link>
          <Link href={`/contact?product=${p.slug}#enquiry`} className="text-sm font-semibold text-charcoal-500 hover:text-forest">Enquire Now</Link>
        </div>
      </div>
    </article>
  );
}
