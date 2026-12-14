import type { Metadata } from "next";
import { SITE_CONFIG } from "@/config/site";

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalUrl = SITE_CONFIG.siteUrl
    ? `${SITE_CONFIG.siteUrl}${path === "/" ? "" : path}`
    : path;

  const ogImage = SITE_CONFIG.siteUrl
    ? `${SITE_CONFIG.siteUrl}/og-image.png`
    : "/og-image.png";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: SITE_CONFIG.brandShown,
      type: "website",
      locale: "en_IN",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${SITE_CONFIG.brandShown} — Trivandrum, Kerala`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
