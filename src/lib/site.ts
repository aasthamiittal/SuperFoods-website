import type { Metadata } from "next";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.superfoodsindia.co.in").replace(/\/$/, "");
export const siteName = "Super Foods";
export const defaultOgImage = "/images/site/banner-quinoa.jpg";

type MetaInput = { title: string; description: string; path: string; image?: string; type?: "website" | "article"; publishedTime?: string };

/** Unique title/description + canonical + Open Graph + Twitter for every page. */
/** Keep descriptions within ~160 chars, cutting at a sentence or word boundary. */
export function clampDescription(d: string, max = 160) {
  const t = d.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const cut = t.slice(0, max - 1);
  const sentence = cut.lastIndexOf(". ");
  return sentence > 90 ? cut.slice(0, sentence + 1) : cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:–-]$/, "") + "…";
}

export function pageMetadata({ title, description: rawDescription, path, image = defaultOgImage, type = "website", publishedTime }: MetaInput): Metadata {
  const description = clampDescription(rawDescription);
  // Append the site suffix only when the result stays within ~65 characters.
  const fitsSuffix = `${title} | Super Foods`.length <= 65;
  return {
    title: fitsSuffix ? title : { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName,
      type,
      locale: "en_IN",
      images: [{ url: image }],
      ...(publishedTime ? { publishedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const absoluteUrl = (path: string) => (path.startsWith("http") ? path : `${siteUrl}${path}`);
