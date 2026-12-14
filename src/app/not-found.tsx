import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center py-24 text-center">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 text-display-lg">This page could not be found.</h1>
      <p className="mt-4 max-w-md text-charcoal-600">It may have moved during our website update. Try our product range or get in touch.</p>
      <div className="mt-8 flex gap-3"><Link href="/products" className="btn-primary">View Products</Link><Link href="/contact" className="btn-outline">Contact Us</Link></div>
    </section>
  );
}
