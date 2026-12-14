import React from "react";
import Script from "next/script";
import { SITE_CONFIG } from "@/config/site";

export function AnalyticsScripts() {
  const { gaMeasurementId, googleAdsId } = SITE_CONFIG.analytics;
  const primaryTag = gaMeasurementId || googleAdsId;
  if (!primaryTag) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(primaryTag)}`}
        strategy="afterInteractive"
      />
      <Script id="kairo-gtag-init" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          ${gaMeasurementId ? `gtag('config', '${gaMeasurementId}');` : ""}
          ${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
        `}
      </Script>
    </>
  );
}
