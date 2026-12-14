import { SITE_CONFIG } from "@/config/site";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function hasAnalyticsConfigured(): boolean {
  return Boolean(
    SITE_CONFIG.analytics.gaMeasurementId || SITE_CONFIG.analytics.googleAdsId
  );
}

export function trackEnquiryStarted(formName: string): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "enquiry_start", {
    form_name: formName,
  });
}

export function trackEnquiryConversion(formName: string): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  window.gtag("event", "generate_lead", {
    form_name: formName,
  });

  if (
    SITE_CONFIG.analytics.googleAdsId &&
    SITE_CONFIG.analytics.googleAdsConversionLabel
  ) {
    window.gtag("event", "conversion", {
      send_to: `${SITE_CONFIG.analytics.googleAdsId}/${SITE_CONFIG.analytics.googleAdsConversionLabel}`,
    });
  }
}

export function trackWhatsAppClick(sourceLocation: string): void {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "whatsapp_click", {
    location: sourceLocation,
  });
}
