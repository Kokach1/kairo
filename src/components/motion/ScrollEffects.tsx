"use client";

import { useEffect } from "react";

/**
 * Single passive scroll loop per page with a requestAnimationFrame guard.
 * Drives:
 *  - [data-rule] --progress (0..1) for DisplayHeadline scroll-drawn rules
 *  - [data-parallax] pixel drift (disabled below 768px and under reduced motion)
 *  - [data-parallax-pct] percentage drift for 3-layer image montages
 *  - [data-pin-section] horizontal track translation, progress bar, and slide scale parallax
 */
export function ScrollLoopCoordinator() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      document.querySelectorAll<HTMLElement>("[data-rule]").forEach((el) => {
        el.style.setProperty("--progress", "1");
      });
      document
        .querySelectorAll<HTMLElement>("[data-pin-progress]")
        .forEach((bar) => {
          bar.style.transform = "scaleX(1)";
        });
      return;
    }

    let ticking = false;

    const update = () => {
      ticking = false;
      if (document.hidden) return;

      const vh = window.innerHeight || 1;
      const vw = window.innerWidth || 1;
      const isMobile = vw < 768;

      // 1. Display headline scroll-drawn rules
      document.querySelectorAll<HTMLElement>("[data-rule]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) {
          if (rect.top < 0) el.style.setProperty("--progress", "1");
          return;
        }
        const total = vh + rect.height;
        const raw = (vh - rect.top) / (total * 0.7);
        const clamped = Math.max(0, Math.min(1, raw));
        el.style.setProperty("--progress", clamped.toFixed(4));
      });

      // 2. Pixel parallax layers (hero media + floating hero panels)
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        if (isMobile) {
          el.style.transform = "translate3d(0, 0, 0)";
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.bottom < -vh || rect.top > vh * 1.5) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const amount = Number(el.dataset.parallax || 20);
        el.style.transform = `translate3d(0, ${(progress * amount * -1).toFixed(2)}px, 0)`;
      });

      // 3. Percentage montage drift (Form 1: opposite vertical movement across 3 layers)
      document.querySelectorAll<HTMLElement>("[data-parallax-pct]").forEach((el) => {
        if (isMobile) {
          el.style.transform = "translate3d(0, 0, 0)";
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (vh - rect.top) / (vh + rect.height) - 0.5; // -0.5 to +0.5
        const pct = Number(el.dataset.parallaxPct || 6);
        el.style.transform = `translate3d(0, ${(progress * pct * 2).toFixed(2)}%, 0)`;
      });

      // 4. Pinned horizontal gallery + inner slide scale parallax
      document
        .querySelectorAll<HTMLElement>("[data-pin-section]")
        .forEach((section) => {
          const track = section.querySelector<HTMLElement>("[data-pin-track]");
          if (!track) return;

          if (isMobile) {
            track.style.transform = "";
            return;
          }

          const rect = section.getBoundingClientRect();
          const scrollable = section.offsetHeight - vh;
          if (scrollable <= 0) return;

          const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
          const maxX = Math.max(0, track.scrollWidth - vw);
          track.style.transform = `translate3d(${(-progress * maxX).toFixed(2)}px, 0, 0)`;

          const bar = section.querySelector<HTMLElement>("[data-pin-progress]");
          if (bar) {
            bar.style.transform = `scaleX(${Math.max(0.05, progress).toFixed(4)})`;
          }

          // Form 3: subtle slide image settle from 1.18 -> 1 as slide enters viewport center
          if (rect.bottom >= 0 && rect.top <= vh) {
            const slides = track.querySelectorAll<HTMLElement>("[data-pin-slide]");
            slides.forEach((slide) => {
              const sRect = slide.getBoundingClientRect();
              const distFromCenter = Math.min(
                1,
                Math.abs(sRect.left + sRect.width / 2 - vw / 2) / vw
              );
              const imgScale = 1 + distFromCenter * 0.14;
              slide.style.setProperty("--slide-scale", imgScale.toFixed(4));
            });
          }
        });
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return null;
}
