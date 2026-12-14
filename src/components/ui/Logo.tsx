import React from "react";
import { SITE_CONFIG } from "@/config/site";

interface LogoProps {
  variant?: "header" | "footer";
  className?: string;
}

/**
 * Renders the client-supplied KAIRO EXPEDITION logo cutout cleanly.
 * Uses the original dark-green PNG without recolouring per brief logo fallback rules:
 * - Header sits on solid white (data-hero="false") so the original mark has maximum contrast.
 * - Footer sits on a clean white plate with 12px padding inside green-900.
 */
export function Logo({ variant = "header", className = "" }: LogoProps) {
  if (variant === "footer") {
    return (
      <span className={`k-logo-plate ${className}`}>
        <img
          src="/images/logo/kairo-logo-w180-1x.png"
          srcSet="/images/logo/kairo-logo-w180-1x.png 1x, /images/logo/kairo-logo-w180-2x.png 2x"
          alt={`${SITE_CONFIG.brandShown} (${SITE_CONFIG.logoWordmark})`}
          width={180}
          height={62}
          className="k-logo-img k-logo-img--footer"
        />
      </span>
    );
  }

  return (
    <img
      src="/images/logo/kairo-logo-h22-1x.png"
      srcSet="/images/logo/kairo-logo-h22-1x.png 1x, /images/logo/kairo-logo-h22-2x.png 2x, /images/logo/kairo-logo-h22-3x.png 3x"
      alt={SITE_CONFIG.brandShown}
      width={64}
      height={22}
      className={`k-logo-img k-logo-img--header ${className}`}
    />
  );
}
