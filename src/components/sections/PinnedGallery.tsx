"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ImageAsset } from "@/content/types";
import { ResponsivePicture } from "@/components/ui/ResponsivePicture";

export interface GallerySlide {
  id: string;
  region: string;
  title: string;
  caption: string;
  image: ImageAsset;
}

interface PinnedGalleryProps {
  eyebrow: string;
  heading: string;
  slides: GallerySlide[];
}

/**
 * Pinned Horizontal Section (motion/05-pinned-sections.md Route A + Form 3 slide parallax):
 * Desktop (>= 768px): sticks at top: 0 for 100svh while vertical scroll scrubs the
 * horizontal track cleanly, with visible Prev/Next controls and keyboard focus tracking.
 * Mobile (< 768px) and reduced motion: natural snap-scroll horizontal rail.
 */
export function PinnedGallery({
  eyebrow,
  heading,
  slides,
}: PinnedGalleryProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const recalc = () => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const isMobile = window.innerWidth < 768;

      if (reduced || isMobile) {
        section.style.removeProperty("height");
        track.style.transform = "";
        return;
      }

      const maxX = Math.max(0, track.scrollWidth - window.innerWidth);
      const travel = Math.round(maxX * 1.15);
      section.style.height = `calc(100svh + ${travel}px)`;
      section.dataset.pinTravel = String(maxX);
    };

    recalc();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(recalc);
    }
    window.addEventListener("resize", recalc, { passive: true });
    return () => window.removeEventListener("resize", recalc);
  }, [slides.length]);

  const scrollToSlide = (targetIdx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, targetIdx));
    setActiveIndex(clamped);

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const isMobile = window.innerWidth < 768;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isMobile || reduced) {
      const slideEl = track.children[clamped] as HTMLElement | undefined;
      slideEl?.scrollIntoView({
        behavior: reduced ? "auto" : "smooth",
        inline: "start",
        block: "nearest",
      });
      return;
    }

    const scrollable = section.offsetHeight - window.innerHeight;
    if (scrollable <= 0) return;
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    const ratio = slides.length > 1 ? clamped / (slides.length - 1) : 0;
    window.scrollTo({
      top: sectionTop + ratio * scrollable,
      behavior: "smooth",
    });
  };

  return (
    <section
      ref={sectionRef}
      data-pin-section="true"
      className="k-pin k-section-deep k-on-dark"
      aria-label={heading}
    >
      <div className="k-pin__sticky">
        <div className="k-container k-pin__header">
          <div>
            <p className="k-eyebrow k-on-dark">{eyebrow}</p>
            <h2 className="k-h2 mt-2">{heading}</h2>
          </div>

          <div className="k-pin__controls">
            <span className="k-pin__counter" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              aria-label="Previous route view"
              className="k-pin__nav-btn"
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              aria-label="Next route view"
              className="k-pin__nav-btn"
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="k-pin__viewport">
          <div ref={trackRef} data-pin-track="true" className="k-pin__track">
            {slides.map((slide, idx) => (
              <article
                key={slide.id}
                data-pin-slide="true"
                tabIndex={0}
                onFocus={() => setActiveIndex(idx)}
                className="k-pin__slide"
              >
                <div className="k-pin__slide-media">
                  <div className="k-pin__slide-img-wrap">
                    <ResponsivePicture
                      asset={slide.image}
                      sizes="(min-width: 1024px) 42vw, 82vw"
                      imgClassName="k-pin__slide-img"
                    />
                  </div>
                </div>
                <div className="k-pin__slide-meta">
                  <p className="k-eyebrow k-on-dark">{slide.region}</p>
                  <h3 className="k-h3 mt-2 k-pin__slide-title">{slide.title}</h3>
                  <p className="k-small k-pin__slide-caption">{slide.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="k-container k-pin__progress-wrap" aria-hidden="true">
          <div className="k-pin__progress-track">
            <div data-pin-progress="true" className="k-pin__progress-bar" />
          </div>
        </div>
      </div>
    </section>
  );
}
