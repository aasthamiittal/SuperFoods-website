import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "./JsonLd";
import { breadcrumbLd } from "@/lib/jsonld";

export type Crumb = { name: string; path: string };

export default function Breadcrumbs({ items, light }: { items: Crumb[]; light?: boolean }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  return (
    <>
      <JsonLd data={breadcrumbLd(all)} />
      <nav aria-label="Breadcrumb">
        <ol className={`flex flex-wrap items-center gap-1.5 text-xs font-medium ${light ? "text-ivory/70" : "text-charcoal-500"}`}>
          {all.map((c, i) => (
            <li key={c.path} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3 w-3 opacity-60" aria-hidden />}
              {i === all.length - 1 ? (
                <span aria-current="page" className={light ? "text-ivory" : "text-forest"}>{c.name}</span>
              ) : (
                <Link href={c.path} className="hover:underline underline-offset-4">{c.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
