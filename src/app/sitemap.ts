import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { DESTINATIONS, SERVICES, TRIPS } from "@/content/data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.siteUrl || "https://kairo-tours-preview.web.app";
  const now = new Date();

  const staticRoutes = [
    "",
    "/destinations",
    "/trips",
    "/services",
    "/about",
    "/contact",
    "/plan-your-trip",
    "/privacy",
    "/terms",
    "/cookies",
    "/cancellation",
    "/credits",
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${base}${route}`,
      lastModified: now,
    })),
    ...DESTINATIONS.map((d) => ({
      url: `${base}/destinations/${d.slug}`,
      lastModified: now,
    })),
    ...SERVICES.map((s) => ({
      url: `${base}/services/${s.slug}`,
      lastModified: now,
    })),
    ...TRIPS.map((t) => ({
      url: `${base}/trips/${t.slug}`,
      lastModified: now,
    })),
  ];
}
