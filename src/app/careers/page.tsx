import Link from "next/link";
import PageHeader from "@/components/PageHeader";
import { company } from "@/data/company";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Current Jobs — Careers at Super Foods, Jalore",
  description: "Current job openings at Super Foods, manufacturer and supplier of super seeds in Jalore, Rajasthan.",
  path: "/careers",
});

export default function CareersPage() {
  return (
    <>
      <PageHeader eyebrow="Careers" title="Current jobs" crumbs={[{ name: "Careers", path: "/careers" }]} />
      <section className="container py-20">
        <div className="max-w-2xl rounded-[1.5rem] border border-sand-300 p-10">
          <p className="font-display text-3xl text-forest-900">No Opening Yet.</p>
          <p className="mt-4 text-charcoal-600">
            There are no open positions at the moment. You are welcome to send your profile to{" "}
            <a href={`mailto:${company.email}`} className="font-semibold text-forest underline underline-offset-4">{company.email}</a> for future opportunities.
          </p>
          <Link href="/about" className="link-arrow mt-8">Learn about Super Foods →</Link>
        </div>
      </section>
    </>
  );
}
