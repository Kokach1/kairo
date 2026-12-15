"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowLeft } from "lucide-react";
import { ImageAsset } from "@/content/types";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

export interface HeroFloatingPanel {
  id: string;
  image: ImageAsset;
  slotClass: string;
  parallaxSpeed: number;
  staggerIndex: number;
}

interface HeroFullBleedProps {
  eyebrow: string;
  headline: string;
  lead?: string;
  image: ImageAsset;
  mobileImage?: ImageAsset;
  floatingPanels?: HeroFloatingPanel[];
  variant?: "home" | "detail";
  backLink?: { href: string; label: string };
  scrollTargetId?: string;
}

export function HeroFullBleed({
  eyebrow,
  headline,
  lead,
  image,
  mobileImage,
  floatingPanels,
  variant = "home",
  backLink,
  scrollTargetId = "after-hero",
}: HeroFullBleedProps) {
  const words = headline.split(" ");

  const scrollToNext = () => {
    const target = document.getElementById(scrollTargetId);
    if (!target) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <section
      data-kairo-hero="true"
      className={`k-hero k-on-dark ${variant === "home" ? "k-hero--home" : "k-hero--detail"}`}
    >
      {/* Background media slot with load settle and desktop parallax */}
      <div className="k-hero__media-wrap" aria-hidden="true">
        <div className="k-hero__media-parallax" data-parallax="24">
          <ResponsivePicture
            asset={image}
            mobileAsset={mobileImage}
            priority
            sizes="100vw"
            className="k-hero__picture"
            imgClassName="k-hero__img"
          />
        </div>
      </div>

      {/* Desktop Multi-Panel Theatrical Layer (02-hero-fullbleed.md variant) */}
      {floatingPanels && floatingPanels.length > 0 ? (
        <div className="k-hero__panels" aria-hidden="true">
          {floatingPanels.map((panel) => (
            <div
              key={panel.id}
              className={`k-hero__panel ${panel.slotClass}`}
              style={{ ["--panel-index" as string]: panel.staggerIndex }}
            >
              <div
                className="k-hero__panel-parallax"
                data-parallax={panel.parallaxSpeed}
              >
                <ResponsivePicture
                  asset={panel.image}
                  priority
                  sizes="(min-width: 1024px) 26vw, 1px"
                  imgClassName="k-hero__panel-img"
                />
              </div>
            </div>
          ))}
        </div>
      ) : null}

      {/* Stacked scrims directly on the section, not on media */}
      <div className="k-hero__scrim-strong" aria-hidden="true" />
      <div className="k-hero__scrim-side" aria-hidden="true" />
      <div className="k-hero__handoff" aria-hidden="true" />

      {backLink ? (
        <div className="k-container k-hero__back-wrap">
          <Link href={backLink.href} className="k-hero__back">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>{backLink.label}</span>
          </Link>
        </div>
      ) : null}

      <div className="k-container k-hero__content">
        <div className="k-hero__text-block">
          <p className="k-eyebrow k-on-dark">{eyebrow}</p>

          <h1
            className={
              variant === "home"
                ? "k-display-xl k-display-xl--hero k-hero__title"
                : "k-display-l k-hero__title"
            }
          >
            {words.map((word, idx) => (
              <React.Fragment key={`${word}-${idx}`}>
                <span className="k-hero__word-mask">
                  <span
                    className="k-hero__word"
                    style={{ ["--word-index" as string]: idx }}
                  >
                    {word}
                  </span>
                </span>
                {idx < words.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </h1>

          {lead ? <p className="k-lead k-hero__lead">{lead}</p> : null}

          {variant === "home" ? (
            <button
              type="button"
              onClick={scrollToNext}
              aria-label="Scroll to overview"
              className="k-hero__scroll-cue"
            >
              <span className="k-hero__scroll-circle" aria-hidden="true">
                <ArrowDown size={18} strokeWidth={1.6} />
              </span>
              <span className="k-hero__scroll-label">Scroll</span>
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}
