import { categories, productsInCategory } from "./products";

export type NavItem = { label: string; href: string };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Quality Assurance", href: "/quality-assurance" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact" },
];

export const productMenu = categories.map((c) => ({
  ...c,
  href: `/categories/${c.slug}`,
  items: productsInCategory(c.slug).map((p) => ({ label: p.name, href: `/products/${p.slug}` })),
}));

export const footerLinks: NavItem[] = [
  { label: "About Us", href: "/about" },
  { label: "All Products", href: "/products" },
  { label: "Quality Assurance", href: "/quality-assurance" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Digital Catalogue", href: "/catalogue" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
  { label: "Site Map", href: "/site-map" },
];
