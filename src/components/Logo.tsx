import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" aria-label="Super Foods — home" className="group inline-flex flex-col leading-none">
      <span className={`font-display text-[1.65rem] italic font-medium tracking-tight ${light ? "text-gold-300" : "text-gold-600"}`}>Super Foods</span>
      <span className={`mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.28em] ${light ? "text-ivory/60" : "text-charcoal-500"}`}>Jalore · India · Est. 2012</span>
    </Link>
  );
}
