"use client";

import { useEffect } from "react";

/**
 * Single passive scroll loop per page with a requestAnimationFrame guard.
 * Drives:
 *  - [data-rule] --progress (0..1) for DisplayHeadline scroll-drawn rules
 *  - [data-parallax] transform drift (disabled below 768px and under reduced motion)
 */
export function ScrollLoopCoordinator() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      document.querySelectorAll<HTMLElement>("[data-rule]").forEach((el) => {
        el.style.setProperty("--progress", "1");
      });
      return;
    }

    let ticking = false;

    const update = () => {
      ticking = false;
      if (document.hidden) return;

      const vh = window.innerHeight || 1;
      const isMobile = window.innerWidth < 768;

      document.querySelectorAll<HTMLElement>("[data-rule]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) {
          if (rect.top < 0) el.style.setProperty("--progress", "1");
          return;
        }
        const total = vh + rect.height;
        const raw = (vh - rect.top) / (total * 0.72);
        const clamped = Math.max(0, Math.min(1, raw));
        el.style.setProperty("--progress", clamped.toFixed(4));
      });

      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        if (isMobile) {
          el.style.transform = "translate3d(0, 0, 0)";
          return;
        }
        const rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const amount = Number(el.dataset.parallax || 18);
        el.style.transform = `translate3d(0, ${(progress * amount * -1).toFixed(2)}px, 0)`;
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
