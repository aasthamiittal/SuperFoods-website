import { Mail, MapPin, MessageCircle, Phone, User, ExternalLink, Building2 } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import EnquiryForm from "@/components/EnquiryForm";
import { company, telHref } from "@/data/company";
import { getProduct, productByLegacyId, products } from "@/data/products";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us — Request a Quote for Bulk Seeds",
  description:
    "Contact Super Foods, Jalore, Rajasthan for bulk quinoa, chia, sesame, flax and other super seeds. Call +91-9057901019, email sales@superfoodsindia.co.in or send an enquiry.",
  path: "/contact",
});

type Props = { searchParams: Promise<{ product?: string; product_slno?: string }> };

export default async function ContactPage({ searchParams }: Props) {
  const sp = await searchParams;
  const pre = (sp.product && getProduct(sp.product)) || (sp.product_slno && productByLegacyId(sp.product_slno)) || undefined;

  const items = [
    { icon: User, label: "Contact Person", body: <p>{company.contactPerson}</p> },
    { icon: Phone, label: "Contact No", body: <p className="flex flex-col">{company.phones.map((p) => <a key={p} href={telHref(p)} className="hover:text-forest">{p}</a>)}</p> },
    { icon: MessageCircle, label: "WhatsApp", body: <p className="flex flex-col">{company.whatsapp.map((p) => <a key={p} href={`https://wa.me/${p.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-forest">{p}</a>)}</p> },
    { icon: Mail, label: "Email", body: <p className="flex flex-col"><a href={`mailto:${company.email}`} className="hover:text-forest">{company.email}</a><a href={`mailto:${company.altEmail}`} className="hover:text-forest">{company.altEmail}</a></p> },
    { icon: MapPin, label: "Manufacturing Address", body: <address className="not-italic">{company.manufacturingAddress.full}</address> },
    { icon: Building2, label: "Head Office", body: <address className="not-italic">{company.headOffice.full}</address> },
  ];

  return (
    <>
      <PageHeader eyebrow="Contact Us" title="Let’s talk seeds." intro="Distributors, wholesalers, importers and bulk buyers — share your requirement and we’ll respond with pricing and availability." crumbs={[{ name: "Contact Us", path: "/contact" }]} />

      <section className="section">
        <div className="container grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul className="grid gap-px overflow-hidden rounded-[1.5rem] border border-sand-300 bg-sand-300 sm:grid-cols-2 lg:grid-cols-1">
              {items.map(({ icon: I, label, body }) => (
                <li key={label} className="flex gap-4 bg-ivory p-6">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-forest-50 text-forest"><I className="h-5 w-5" aria-hidden /></span>
                  <div className="text-[0.95rem] text-charcoal-600"><p className="label !mb-1">{label}</p>{body}</div>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={company.whatsappLink} target="_blank" rel="noopener noreferrer" className="btn-primary !bg-[#1f7a4d]"><MessageCircle className="h-4 w-4" /> Chat on WhatsApp</a>
              <a href={company.mapsLink} target="_blank" rel="noopener noreferrer" className="btn-outline">360° Google Tour <ExternalLink className="h-4 w-4" /></a>
            </div>
            <p className="mt-6 text-sm text-charcoal-500">
              Also find us on{" "}
              {company.profiles.map((p, i) => (
                <span key={p.href}>{i > 0 && " and "}<a href={p.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-forest">{p.label}</a></span>
              ))}
              . GST No. {company.gst}
            </p>
          </div>

          <div id="enquiry" className="scroll-mt-28 lg:col-span-7">
            <div className="rounded-[2rem] border border-sand-300 bg-sand-100 p-6 md:p-10">
              <p className="eyebrow">Enquiry Form</p>
              <h2 className="mt-3 text-display-md">Request a quote{pre ? ` for ${pre.name}` : ""}</h2>
              <p className="mt-3 text-charcoal-600">Tell us what you need — product, quantity and destination.</p>
              <div className="mt-8">
                <EnquiryForm products={products.map((p) => ({ slug: p.slug, name: p.name }))} defaultProduct={pre?.slug} fallbackEmail={company.email} fallbackWhatsapp={company.whatsappLink} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="map-title" className="pb-24">
        <div className="container">
          <h2 id="map-title" className="text-2xl">Find our manufacturing unit</h2>
          <p className="mt-2 text-charcoal-600">{company.manufacturingAddress.full}</p>
          <div className="mt-6 aspect-[16/9] overflow-hidden rounded-[1.5rem] border border-sand-300 bg-sand md:aspect-[21/8]">
            <iframe
              title="Map — Super Foods manufacturing unit, Sayala, Jalore"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapEmbedQuery)}&z=13&output=embed`}
              className="h-full w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
