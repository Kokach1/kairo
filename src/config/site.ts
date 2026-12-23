export interface SocialLink {
  name: "Instagram" | "Facebook" | "YouTube";
  url: string;
}

export const SITE_CONFIG = {
  brandShown: "Kairo Tours",
  brandRegistered: "Kairo Expedition",
  logoWordmark: "Kairo Expedition",
  logoMatchesShownName: false,
  registration: "JTDA Trivandrum",
  approverName: "Ashkar Muhammad",
  address: "Kairo Expedition, Karyavattom, Kazhakkoottam 695581, Trivandrum",
  addressParts: {
    streetAddress: "Karyavattom, Kazhakkoottam",
    addressLocality: "Thiruvananthapuram",
    addressRegion: "Kerala",
    postalCode: "695581",
    addressCountry: "IN",
  },
  replyPromise: "We reply within 3 hours during working hours.",
  replyPromiseShort: "Reply within 3 hours during working hours",
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || "").replace(/\/+$/, ""),
  phoneDisplay: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "",
  phoneTel: process.env.NEXT_PUBLIC_PHONE_TEL || "",
  phoneDisplay2: process.env.NEXT_PUBLIC_PHONE_DISPLAY_2 || "",
  phoneTel2: process.env.NEXT_PUBLIC_PHONE_TEL_2 || "",
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").replace(/\D/g, ""),
  whatsappPrefill:
    "Hello Kairo Tours, I would like to enquire about a cab or tour package. Could you share a quote?",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  openingHours: process.env.NEXT_PUBLIC_OPENING_HOURS || "",
  socialLinks: [
    ...(process.env.NEXT_PUBLIC_INSTAGRAM_URL
      ? [{ name: "Instagram" as const, url: process.env.NEXT_PUBLIC_INSTAGRAM_URL }]
      : []),
  ] as SocialLink[],
  analytics: {
    gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "",
    googleAdsId: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || "",
    googleAdsConversionLabel: process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL || "",
  },
  firebase: {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || "",
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || "",
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || "",
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || "",
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || "",
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || "",
  },
} as const;

export function hasPhoneConfig(): boolean {
  return Boolean(SITE_CONFIG.phoneDisplay && SITE_CONFIG.phoneTel);
}

export function hasPhone2Config(): boolean {
  return Boolean(SITE_CONFIG.phoneDisplay2 && SITE_CONFIG.phoneTel2);
}

export function hasWhatsappConfig(): boolean {
  return SITE_CONFIG.whatsappNumber.length >= 8;
}

export function hasEmailConfig(): boolean {
  return Boolean(SITE_CONFIG.email && SITE_CONFIG.email.includes("@"));
}

export function hasFirebaseConfig(): boolean {
  const f = SITE_CONFIG.firebase;
  return Boolean(f.apiKey && f.projectId && f.appId);
}

export function getWhatsAppHref(): string | null {
  if (!hasWhatsappConfig()) return null;
  const text = encodeURIComponent(SITE_CONFIG.whatsappPrefill);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${text}`;
}

export function getGoogleMapsHref(): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    SITE_CONFIG.address
  )}`;
}

export function assertProductionConfig(): void {
  if (process.env.STRICT_PRODUCTION_CONFIG !== "true") return;

  const missing: string[] = [];
  if (!SITE_CONFIG.siteUrl) missing.push("NEXT_PUBLIC_SITE_URL");
  if (!SITE_CONFIG.phoneDisplay) missing.push("NEXT_PUBLIC_PHONE_DISPLAY");
  if (!SITE_CONFIG.phoneTel) missing.push("NEXT_PUBLIC_PHONE_TEL");
  if (!SITE_CONFIG.whatsappNumber) missing.push("NEXT_PUBLIC_WHATSAPP_NUMBER");
  if (!SITE_CONFIG.email) missing.push("NEXT_PUBLIC_EMAIL");
  if (!SITE_CONFIG.openingHours) missing.push("NEXT_PUBLIC_OPENING_HOURS");
  if (!hasFirebaseConfig()) {
    missing.push(
      "NEXT_PUBLIC_FIREBASE_API_KEY",
      "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
      "NEXT_PUBLIC_FIREBASE_APP_ID"
    );
  }

  if (missing.length > 0) {
    throw new Error(
      `Production config guard failed. Missing required environment variables: ${missing.join(", ")}`
    );
  }
}
