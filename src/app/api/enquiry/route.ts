import { NextResponse } from "next/server";
import { products } from "@/data/products";

/**
 * Enquiry integration point.
 * Delivery is attempted via (in order) RESEND_API_KEY → ENQUIRY_WEBHOOK_URL.
 * If neither is configured, the API returns 503 and the form tells the visitor to use email/WhatsApp —
 * it never reports a false success. See README → "Enquiry form".
 */
export const runtime = "nodejs";

type Body = Record<string, unknown>;
const str = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

export async function POST(req: Request) {
  let body: Body;
  try {
    body = (await req.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  // Honeypot: silently drop bots without claiming delivery to a real person.
  if (str(body.website, 200)) return NextResponse.json({ ok: false, error: "Rejected." }, { status: 400 });

  const data = {
    name: str(body.name, 120),
    company: str(body.company, 160),
    email: str(body.email, 200),
    phone: str(body.phone, 30),
    product: str(body.product, 80),
    quantity: str(body.quantity, 120),
    message: str(body.message, 3000),
  };
  if (!data.name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email) || !/^[+()\d\s-]{7,20}$/.test(data.phone) || !data.product || !data.quantity) {
    return NextResponse.json({ ok: false, error: "Please complete all required fields." }, { status: 422 });
  }
  const productName = products.find((p) => p.slug === data.product)?.name ?? (data.product === "multiple" ? "Multiple products / other" : data.product);
  const payload = { ...data, productName, submittedAt: new Date().toISOString(), source: "superfoodsindia.co.in" };
  const subject = `Website enquiry: ${productName} — ${data.name}${data.company ? ` (${data.company})` : ""}`;
  const rows = [["Name", data.name], ["Company", data.company], ["Email", data.email], ["Phone", data.phone], ["Product", productName], ["Quantity", data.quantity], ["Message", data.message]];

  try {
    if (process.env.RESEND_API_KEY && process.env.ENQUIRY_FROM_EMAIL) {
      const r = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: process.env.ENQUIRY_FROM_EMAIL,
          to: [process.env.ENQUIRY_TO_EMAIL || "sales@superfoodsindia.co.in"],
          reply_to: data.email,
          subject,
          html: `<h2>${esc(subject)}</h2><table cellpadding="6">${rows.map(([k, v]) => `<tr><th align="left">${k}</th><td>${esc(v).replace(/\n/g, "<br>")}</td></tr>`).join("")}</table>`,
        }),
      });
      if (!r.ok) throw new Error(`Resend ${r.status}`);
      return NextResponse.json({ ok: true });
    }
    if (process.env.ENQUIRY_WEBHOOK_URL) {
      const r = await fetch(process.env.ENQUIRY_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ subject, ...payload }) });
      if (!r.ok) throw new Error(`Webhook ${r.status}`);
      return NextResponse.json({ ok: true });
    }
  } catch (e) {
    console.error("[enquiry] delivery failed", e);
    return NextResponse.json({ ok: false, error: "Our enquiry service is temporarily unavailable." }, { status: 502 });
  }

  console.warn("[enquiry] No delivery provider configured (RESEND_API_KEY / ENQUIRY_WEBHOOK_URL).");
  return NextResponse.json({ ok: false, error: "Online enquiries are not yet enabled." }, { status: 503 });
}
