/** Verified company information, transcribed from superfoodsindia.co.in (see docs/AUDIT.md). */
export const company = {
  name: "Super Foods",
  legalName: "SUPER FOODS",
  brand: "Quinoa GOLD",
  gst: "08BYSPR0297P1Z8",
  established: "2012",
  location: "Jalore, Rajasthan",
  natureOfBusiness: "Manufacturers, Exporters, Wholesaler, Retailer",
  employees: "10 to 20 People",
  turnover: "Rs.25 to 50 Crore Approx.",
  ceo: "Mr. Ramesh Raj",
  contactPerson: "Mr. Ramessh Raj",
  email: "sales@superfoodsindia.co.in",
  altEmail: "superfoods094@gmail.com",
  phones: ["+91-9057901019", "+91-6376749703", "+91-9772997577"],
  whatsapp: ["+91-9057901019", "+91-6376749703"],
  whatsappLink:
    "https://api.whatsapp.com/send?phone=919057901019&text=Hello%21+I+found+your+website+https%3A%2F%2Fwww.superfoodsindia.co.in+and+am+interested+in+your+products.",
  manufacturingAddress: {
    street: "Babtara, Sayala",
    locality: "Jalore",
    region: "Rajasthan",
    postalCode: "343022",
    country: "India",
    full: "Babtara, Sayala, Jalore, Rajasthan - 343022, India",
  },
  headOffice: {
    street: "Sangariya",
    locality: "Jodhpur",
    region: "Rajasthan",
    postalCode: "342013",
    country: "India",
    full: "Sangariya, Jodhpur, Rajasthan - 342013, India",
  },
  mapsLink: "https://maps.app.goo.gl/nHFnRJbtY4sNseTb7",
  mapEmbedQuery: "Babtara, Sayala, Jalore, Rajasthan 343022, India",
  profiles: [
    { label: "ExportersIndia", href: "https://www.exportersindia.com/super-foods/" },
    { label: "Indian Yellow Pages", href: "https://www.indianyellowpages.com/jalore/super-foods-sayala-jalore-7026281/" },
  ],
} as const;

export const telHref = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

/** Original "About Us" copy (typo "Flex" → "Flax" corrected; flagged in AUDIT.md). */
export const about = {
  intro:
    "Super Foods is the Reliable Manufacturer, Processor, Exporter and Supplier of White Quinoa Seeds, Red Quinoa Seeds, Black Quinoa Seeds, Chia Seeds, Flax Seeds, Hemp Seeds, Pumpkin Seeds, Sunflower Seeds and Much More. Our Company was incorporated in the year 2012 in Jalore, Rajasthan.",
  commitment:
    "All our products are safe for consumption and are fresh. We make sure that our products meet the expectations of our customers and clients. We believe in transparent business policies and provide every detail about our product and services to our customers before they deal with us.",
  staff:
    "Under the supervision and guidance of our staff members, we have gained respect and name in the market. They have vast experience and amazing management skills. Their knowledge has helped us in serving our customers in the best possible way.",
  team:
    "Our company is a good combination of quality check experts, financial administrators, marketing experts and much more. They have in-depth knowledge and expertise in this field have helped our company grow in limited time. With hands-on experience in respective domains, they execute their duties of financial management, production and quality checking. They make sure that our customers get the best quality products always.",
  quality:
    "We have in-house quality analysts who perform quality tests to ensure that the products are of good quality and meets the international standard quality.",
  closing: "Therefore contact us and get our services today.",
};

export const companyFacts = [
  { label: "Name of CEO", value: company.ceo },
  { label: "Year of Establishment", value: company.established },
  { label: "Nature of Business", value: company.natureOfBusiness },
  { label: "Number of Employees", value: company.employees },
  { label: "Annual Turnover", value: company.turnover },
  { label: "GST No.", value: company.gst },
];
