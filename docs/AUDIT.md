# Super Foods India — Website Audit & Content Migration Plan

Audit date: 14 Dec 2026 · Source: https://www.superfoodsindia.co.in/ (crawled with HTTP fetches of every URL in `sitemap.xml` plus every internal link found on those pages).

## 1. Page inventory

| Legacy URL | Status | Content | New URL (301) |
|---|---|---|---|
| `/` | 200 | Home: nav, 5 hero banners, product range (8), 3 info tiles, 5 testimonials, welcome text, company facts | `/` |
| `/about-us.htm` | 200 | Intro, team, quality assurance, company facts table | `/about` |
| `/agro-seeds.htm` | 200 | "Super Seeds" — all 18 products grouped | `/products` |
| `/chia-seeds.htm` | 200 | Category: Black, Brown, White Chia | `/categories/chia-seeds` |
| `/sesame-seeds.htm` | 200 | Category: White Sesame | `/categories/sesame-seeds` |
| `/quinoa-seeds.htm` | 200 | Category: Black, Organic, Red, White Quinoa | `/categories/quinoa-seeds` |
| 18 product pages `/<product>.htm` | 200 | Product detail (see §3) | `/products/<product>` |
| `/testimonials.htm` | 200 | Rating summary + 5 reviews | `/testimonials` |
| `/contact-us.htm` | 200 | Contact person, emails, phones, addresses, profile links, 360° tour | `/contact` |
| `/Flipbook.htm` | 200 | 8-page flipbook + PDF (`/flip-pdf-9919.pdf`) | `/catalogue` |
| `/current-jobs.htm` | 200 | "No Opening Yet." | `/careers` |
| `/sitemap.htm` | 200 | HTML sitemap | `/site-map` |
| `/enquiry-form-10019.htm?product_slno=…` | 200 | Platform enquiry form | `/contact?product_slno=…` (product pre-selected) |
| `/products.rss` | 200 | Product RSS | `/products` |
| `/blog/` | 200 | Blog listing, 14 posts | `/blog` |
| 14 posts `/blog/<slug>_<id>.htm` | 200 | Full articles | `/blog/<slug>` |
| 8 blog category pages `/blog/<cat>.htm` | 200 | Category listings | `/blog/category/<cat>` |
| `/testimonials-inner-2.htm` | **404** | Listed in sitemap.xml but returns error page | `/testimonials` |

`robots.txt` allows all; references `sitemap.xml`.

## 2. Company information (verbatim sources)

- Name: SUPER FOODS · Brand on products: **Quinoa GOLD** · GST: 08BYSPR0297P1Z8
- Established 2012, Jalore, Rajasthan · Nature of business: Manufacturers, Exporters, Wholesaler, Retailer
- Annual turnover: Rs.25 to 50 Crore Approx. (About page)
- Manufacturing address: Babtara, Sayala, Jalore, Rajasthan - 343022, India
- Head office: Sangariya, Jodhpur, Rajasthan - 342013, India
- Contact person: Mr. Ramessh Raj
- Email: sales@superfoodsindia.co.in · Alternate: superfoods094@gmail.com
- Phone: +91-9057901019, +91-6376749703, +91-9772997577 · WhatsApp: +91-9057901019, +91-6376749703
- Profiles: exportersindia.com/super-foods/, indianyellowpages.com/jalore/super-foods-sayala-jalore-7026281/
- Google Maps / 360° tour: https://maps.app.goo.gl/nHFnRJbtY4sNseTb7
- No social media accounts are linked on the site (only share buttons).
- No mission/vision statement, history timeline, management bios or certificates page exist on the site.

## 3. Products (18) — all migrated to `src/data/products.json`

Every product carries Brand Name "Quinoa GOLD". Prices are INR (₹ icon in source).

| Product | Category | Price | MOQ | Notable specs |
|---|---|---|---|---|
| Black Chia Seeds | Chia | ₹80–240/kg | 25 kgs | Dried, Organic, 6 months, Black, 1kg/5kg |
| Brown Chia Seeds | Chia | ₹100–250/kg | 25 KGS | Nutrition per 100 g, 6 Months |
| White Chia Seeds | Chia | "Depends of the quantity" | 100 Kilogram | Organic, Plastic Bags, India |
| White Sesame Seeds | Sesame | ₹95–120/kg | 25 kgs | Making Oil, Organic, 1 year, Moisture 1-3%max |
| Black / Red / White Quinoa Seeds | Quinoa | — | — | 10 Kg, Moisture 12%, Gluten Free, Fat Free |
| Organic Quinoa Seeds | Quinoa | — | 100 Kilogram | Organic seeds, 4 images |
| Pumpkin Seeds | Other | ₹380–400/kg | 25 kgs | FSSAI certification, Organic, 1 year |
| Sunflower Seeds | Other | ₹215–250/kg | 25 kgs | Nutrition data, 5kg packet |
| Alfalfa Seeds | Other | ₹200–325/kg | 25 kgs | Dried, 6Months |
| Flax Seeds | Other | ₹95–100/kg | 25 KGS | Nutrition data |
| Watermelon Seeds | Other | — | 25 Kilogram | 20-25kg |
| Kalonji Seeds | Other | — | — | FSSAI Certified, Food Grade |
| Buckwheat Hull | Other | — | — | Natural, 20-30 Kg |
| Basil Seeds | Other | — | — | Organic, Black, 10-20kg |
| Hemp Seeds | Other | ₹200–360/kg | 25 KGS | Nutrition data |
| Quinoa Puffs | Other | — | — | Gluten Free, High In Protein, 100% purity |

Six products have long-form descriptions (Black Chia, Brown Chia, White Sesame, Sunflower, Alfalfa, Flax, Hemp); the rest show specifications only. Where a field is missing it is **not displayed** on the new site. MOQ unit casing was normalised to "kg" for display only.

## 4. Testimonials (5 shown of "30 users")

Burning Eyes K9 (white sesame seeds, 16 May 2026), Anshika Agrawal (black sesame seeds, 10 May 2026), Rahul Bhille (white quinoa seeds, 04 May 2026), Naga Mani Tiyyala (Buckwheat Hull, 28 Apr 2026), Mukesh Gupta, Chajju Ram Gupta (White Chia Seeds, 08 Mar 2024). Rating summary: 4.5/5, 30 reviews, 15×5★, 15×4★; Satisfaction/Response/Quality/Delivery 100%. Only the five visible reviews are migrated; the summary is shown as stated by the source page.

## 5. Blog (14 posts, all migrated in full to `src/data/blog-posts.json`)

Original HTML was cleaned (inline styles removed, heading levels normalised to `h2` under the page `h1`, internal links rewritten to new URLs). Text was not shortened or rewritten. Legacy blog pages had **no `<title>` or meta description** — new metadata is generated from the original title and excerpt.

## 6. Catalogue

8 pages (1240×1754 JPEG) + 3-page PDF (5.4 MB). Both downloaded to `public/catalogue/`. Pages 1–3 and 8 were reviewed visually; pages 4–7 are product sheets that were not transcribed (displayed as images).

## 7. Inconsistencies flagged for client verification

1. **CEO name spelling**: "Mr. Ramessh Raj" (home, contact, catalogue p.8) vs "Mr. Ramesh Raj" (About page, catalogue p.2). New site uses the Contact page spelling "Ramessh Raj" in contact context and the About table spelling on About — **please confirm**.
2. **Employees**: "20-30 People" (home) vs "10 to 20 People" (About, catalogue). New site shows About value "10 to 20 People" — **confirm**.
3. **Phone numbers**: website lists +91-6376749703; catalogue lists +91-9057107075 and landline 08047016950 instead. Website numbers used.
4. **Extra emails in catalogue**: superfoods093@gmail.com, Quinoagold47@gmail.com — not on website; not used.
5. "Flex Seeds" typo in the company intro. Corrected to "Flax Seeds" on the new site; revert if the original wording is wanted.
6. Testimonial for "black sesame seeds" and a blog link to `/black-sesame-seeds.htm` reference a product that does not exist on the site (link 404s). Link redirected to Sesame category.
7. Home/products meta titles are keyword-stuffed and mismatched (home title is about "Brown Chia Seeds"). New titles are unique per page; legacy keywords retained in product data for reference.
8. `testimonials-inner-2.htm` in sitemap.xml returns 404.
9. No certification documents are published. Only "FSSAI" appears as a spec on Pumpkin and Kalonji Seeds (and the FSSAI mark on Quinoa GOLD packaging photos). The new site claims nothing beyond this.
10. Packaging in the hero banner reads "Marketed and packed by SHREE SUPER FOODS" — legal entity name to confirm.

## 8. Migration plan

- Next.js 15 App Router + TypeScript + Tailwind 3 + Framer Motion + Lucide + React Hook Form.
- Clean URLs with 301 redirects for every legacy URL (`next.config.mjs`).
- Data-driven pages from `src/data/*` (products, blog, testimonials, company, navigation).
- Enquiry form → `/api/enquiry` (see README for integration; no fake success).
- SEO: per-page metadata, canonical, Open Graph, `sitemap.xml`, `robots.txt`, JSON-LD (Organization, BreadcrumbList, Product without fabricated offers, Article).
