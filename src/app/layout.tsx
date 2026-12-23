import type { Metadata, Viewport } from "next";
import "@/tokens/colors.css";
import "@/tokens/typography.css";
import "@/tokens/spacing.css";
import "@/tokens/motion.css";
import "@/styles/components.css";
import { assertProductionConfig, SITE_CONFIG } from "@/config/site";
import { TOKEN_THEME_COLOR } from "@/tokens/palette";
import { SplitNavigation } from "@/components/layout/SplitNavigation";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { ScrollLoopCoordinator } from "@/components/motion/ScrollEffects";
import { AnalyticsScripts } from "@/components/analytics/AnalyticsScripts";

assertProductionConfig();

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: TOKEN_THEME_COLOR,
};

export const metadata: Metadata = {
  metadataBase: SITE_CONFIG.siteUrl
    ? new URL(SITE_CONFIG.siteUrl)
    : new URL("https://kairo-tours-preview.web.app"),
  title: `${SITE_CONFIG.brandShown} | Cabs & Tour Packages from Trivandrum`,
  description:
    "Door-to-door cabs, airport pick and drop, pilgrimage trips and tour packages from Trivandrum across South India. Price on request.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@200..800&family=Roboto+Condensed:wght@300;400;700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preload"
          as="image"
          media="(min-width: 768px)"
          href="/images/hero/home-hero-kerala-backwaters-16x9-1440.avif"
          imageSrcSet="/images/hero/home-hero-kerala-backwaters-16x9-480.avif 480w, /images/hero/home-hero-kerala-backwaters-16x9-960.avif 960w, /images/hero/home-hero-kerala-backwaters-16x9-1440.avif 1440w, /images/hero/home-hero-kerala-backwaters-16x9-2400.avif 2400w"
          imageSizes="100vw"
        />
        <link
          rel="preload"
          as="image"
          media="(max-width: 767px)"
          href="/images/hero/home-hero-mobile-munnar-9x16-750.avif"
          imageSrcSet="/images/hero/home-hero-mobile-munnar-9x16-480.avif 480w, /images/hero/home-hero-mobile-munnar-9x16-750.avif 750w, /images/hero/home-hero-mobile-munnar-9x16-1080.avif 1080w"
          imageSizes="100vw"
        />
      </head>
      <body>
        <a href="#main-content" className="k-skip-link">
          Skip to main content
        </a>
        <SplitNavigation />
        <main id="main-content">{children}</main>
        <Footer />
        <WhatsAppButton />
        <ScrollLoopCoordinator />
        <AnalyticsScripts />
      </body>
    </html>
  );
}
