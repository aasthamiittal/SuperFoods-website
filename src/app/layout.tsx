import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import JsonLd from "@/components/JsonLd";
import { organizationLd } from "@/lib/jsonld";
import { siteUrl, defaultOgImage } from "@/lib/site";

const display = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap", axes: ["opsz", "SOFT"] });
const sans = Manrope({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Super Foods | Quinoa, Chia & Super Seeds Manufacturer and Exporter, Jalore", template: "%s | Super Foods" },
  description:
    "Super Foods is a manufacturer, processor, exporter and supplier of quinoa, chia, flax, hemp, pumpkin, sunflower and other super seeds, established in 2012 in Jalore, Rajasthan.",
  applicationName: "Super Foods",
  openGraph: { siteName: "Super Foods", locale: "en_IN", type: "website", images: [{ url: defaultOgImage }] },
  icons: { icon: "/favicon.ico" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#1F3A2B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${sans.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-ivory">
          Skip to content
        </a>
        <JsonLd data={organizationLd()} />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
