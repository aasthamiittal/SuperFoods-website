"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { CheckCircle2, AlertCircle, ChevronDown, Loader2, Send } from "lucide-react";

export type EnquiryValues = {
  name: string;
  company: string;
  email: string;
  phone: string;
  product: string;
  quantity: string;
  message: string;
  website?: string; // honeypot
};

type Props = { products: { slug: string; name: string }[]; defaultProduct?: string; fallbackEmail: string; fallbackWhatsapp: string };

type Status = { kind: "idle" } | { kind: "success" } | { kind: "error"; message: string };

export default function EnquiryForm({ products, defaultProduct = "", fallbackEmail, fallbackWhatsapp }: Props) {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<EnquiryValues>({
    defaultValues: { product: defaultProduct, name: "", company: "", email: "", phone: "", quantity: "", message: "" },
  });

  const onSubmit = async (values: EnquiryValues) => {
    setStatus({ kind: "idle" });
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(values) });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (res.ok && data.ok) {
        setStatus({ kind: "success" });
        reset({ product: values.product, name: "", company: "", email: "", phone: "", quantity: "", message: "" });
      } else {
        setStatus({ kind: "error", message: data.error ?? "We could not send your enquiry." });
      }
    } catch {
      setStatus({ kind: "error", message: "Network error — your enquiry was not sent." });
    }
  };

  const err = (k: keyof EnquiryValues) => errors[k] && <p className="mt-1.5 text-xs text-red-700" role="alert">{errors[k]?.message}</p>;

  if (status.kind === "success") {
    return (
      <div className="rounded-2xl border border-forest/20 bg-forest-50 p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest" aria-hidden />
        <p className="mt-4 font-display text-2xl text-forest-900">Thank you — your enquiry has been sent.</p>
        <p className="mt-2 text-charcoal-600">Our team will get back to you shortly.</p>
        <button type="button" onClick={() => setStatus({ kind: "idle" })} className="btn-outline mt-6">Send another enquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className="label">Name *</label>
        <input id="name" autoComplete="name" className="field" aria-invalid={!!errors.name} {...register("name", { required: "Please enter your name", maxLength: { value: 120, message: "Too long" } })} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="company" className="label">Company name</label>
        <input id="company" autoComplete="organization" className="field" {...register("company", { maxLength: { value: 160, message: "Too long" } })} />
      </div>
      <div>
        <label htmlFor="email" className="label">Email *</label>
        <input id="email" type="email" autoComplete="email" className="field" aria-invalid={!!errors.email} {...register("email", { required: "Please enter your email", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Please enter a valid email" } })} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="phone" className="label">Phone *</label>
        <input id="phone" type="tel" autoComplete="tel" placeholder="+91 …" className="field" aria-invalid={!!errors.phone} {...register("phone", { required: "Please enter your phone number", pattern: { value: /^[+()\d\s-]{7,20}$/, message: "Please enter a valid phone number" } })} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="product" className="label">Product of interest *</label>
        <div className="relative">
          <select id="product" defaultValue={defaultProduct} className="field appearance-none pr-10" aria-invalid={!!errors.product} {...register("product", { required: "Please choose a product" })}>
            <option value="">Select a product</option>
            {products.map((p) => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            <option value="multiple">Multiple products / other</option>
          </select>
          <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest" aria-hidden />
        </div>
        {err("product")}
      </div>
      <div>
        <label htmlFor="quantity" className="label">Required quantity *</label>
        <input id="quantity" placeholder="e.g. 500 kg per month" className="field" aria-invalid={!!errors.quantity} {...register("quantity", { required: "Please tell us the quantity", maxLength: { value: 120, message: "Too long" } })} />
        {err("quantity")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="message" className="label">Message</label>
        <textarea id="message" rows={5} placeholder="Packaging, destination country, delivery timeline…" className="field resize-y" {...register("message", { maxLength: { value: 3000, message: "Message is too long" } })} />
        {err("message")}
      </div>
      <div className="hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input id="website" tabIndex={-1} autoComplete="off" {...register("website")} />
      </div>

      {status.kind === "error" && (
        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800 sm:col-span-2" role="alert">
          <AlertCircle className="h-5 w-5 shrink-0" aria-hidden />
          <p>
            {status.message} Please email <a className="font-semibold underline" href={`mailto:${fallbackEmail}`}>{fallbackEmail}</a> or{" "}
            <a className="font-semibold underline" href={fallbackWhatsapp} target="_blank" rel="noopener noreferrer">message us on WhatsApp</a>.
          </p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-charcoal-500">* Required fields. We only use your details to respond to this enquiry.</p>
        <button type="submit" disabled={isSubmitting} className="btn-primary">
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
          {isSubmitting ? "Sending…" : "Send Enquiry"}
        </button>
      </div>
    </form>
  );
}
