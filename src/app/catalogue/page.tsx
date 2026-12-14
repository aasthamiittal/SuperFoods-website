import PageHeader from "@/components/PageHeader";
import CatalogueViewer from "@/components/CatalogueViewer";
import CTASection from "@/components/CTASection";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Digital Product Catalogue (Flipbook & PDF)",
  description: "View the Super Foods digital catalogue online — company profile, quinoa, chia and super seed product sheets and contact details — or download the PDF.",
  path: "/catalogue",
  image: "/catalogue/page-1.jpg",
});

const pages = Array.from({ length: 8 }, (_, i) => `/catalogue/page-${i + 1}.jpg`);

export default function CataloguePage() {
  return (
    <>
      <PageHeader eyebrow="Digital Catalogue" title="Flip through our catalogue" intro="Company profile, product sheets and contact details in one place. Use the arrows or your keyboard to turn pages." crumbs={[{ name: "Catalogue", path: "/catalogue" }]} />
      <section className="section bg-ivory">
        <div className="container">
          <CatalogueViewer pages={pages} pdf="/catalogue/super-foods-catalogue.pdf" />
        </div>
      </section>
      <CTASection />
    </>
  );
}
