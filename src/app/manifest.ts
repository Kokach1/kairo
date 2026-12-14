import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/config/site";
import { TOKEN_BG_COLOR, TOKEN_THEME_COLOR } from "@/tokens/palette";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SITE_CONFIG.brandShown,
    short_name: SITE_CONFIG.brandShown,
    description:
      "Cabs, airport transfers, pilgrimage trips and tour packages from Trivandrum across Kerala and Tamil Nadu.",
    start_url: "/",
    display: "standalone",
    background_color: TOKEN_BG_COLOR,
    theme_color: TOKEN_THEME_COLOR,
    icons: [
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
