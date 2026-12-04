import type { Metadata } from "next";
import { SITE } from "@/constants/site";
import { PAGE_SEO, absoluteUrl, type PageSeo } from "@/constants/seo";

export const isPreview = process.env.NODE_ENV === "development" ||
  process.env.SEO_PREVIEW === "true";

export function createPageMetadata({ title, description, path, image, noIndex }: PageSeo): Metadata {
  const url = absoluteUrl(path);
  const preview = {
    url: absoluteUrl(image ?? SITE.ogImage),
    width: 1200,
    height: 630,
    alt: image ? title : `${SITE.name} | ${SITE.tagline}`,
  };
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    robots: isPreview || noIndex ? { index: false, follow: false } : {
      index: true, follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    },
    openGraph: { type: "website", locale: SITE.locale, siteName: SITE.name, title, description, url, images: [preview] },
    twitter: { card: "summary_large_image", title, description, images: [preview] },
  };
}

export const defaultMetadata: Metadata = {
  ...createPageMetadata(PAGE_SEO.home),
  metadataBase: new URL(SITE.url),
  title: { default: PAGE_SEO.home.title, template: `%s | ${SITE.name}` },
  applicationName: SITE.name,
  publisher: SITE.name,
  category: "technology",
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
  icons: {
    icon: [
      { url: "/icons/waleion-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
};
