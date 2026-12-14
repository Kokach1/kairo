import React from "react";
import { SITE_CONFIG, hasPhoneConfig } from "@/config/site";

export function TravelAgencyJsonLd() {
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: SITE_CONFIG.brandShown,
    legalName: SITE_CONFIG.brandRegistered,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE_CONFIG.addressParts.streetAddress,
      addressLocality: SITE_CONFIG.addressParts.addressLocality,
      addressRegion: SITE_CONFIG.addressParts.addressRegion,
      postalCode: SITE_CONFIG.addressParts.postalCode,
      addressCountry: SITE_CONFIG.addressParts.addressCountry,
    },
    areaServed: [
      { "@type": "City", name: "Thiruvananthapuram" },
      { "@type": "State", name: "Kerala" },
      { "@type": "State", name: "Tamil Nadu" },
    ],
  };

  if (SITE_CONFIG.siteUrl) {
    data.url = SITE_CONFIG.siteUrl;
  }
  if (hasPhoneConfig()) {
    data.telephone = SITE_CONFIG.phoneTel;
  }
  if (SITE_CONFIG.openingHours) {
    data.openingHours = SITE_CONFIG.openingHours;
  }
  if (SITE_CONFIG.socialLinks.length > 0) {
    data.sameAs = SITE_CONFIG.socialLinks.map((s) => s.url);
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
