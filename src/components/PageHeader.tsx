import Breadcrumbs, { type Crumb } from "./Breadcrumbs";

type Props = { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; crumbs: Crumb[]; children?: React.ReactNode };

/** Editorial page header used by all internal pages. */
export default function PageHeader({ eyebrow, title, intro, crumbs, children }: Props) {
  return (
    <header className="relative overflow-hidden border-b border-sand-300/60 bg-sand-100">
      <div className="grain absolute inset-0 opacity-60" aria-hidden />
      <div className="container relative pb-14 pt-10 md:pb-20 md:pt-14">
        <Breadcrumbs items={crumbs} />
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 text-display-xl">{title}</h1>
          </div>
          {intro && <div className="text-lg leading-relaxed text-charcoal-600 lg:col-span-4">{intro}</div>}
        </div>
        {children}
      </div>
    </header>
  );
}
