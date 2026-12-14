"use client";

import React, { useEffect, useRef } from "react";

interface StaggerGridProps {
  children: React.ReactNode;
  className?: string;
  stepMs?: number;
  maxStagger?: number;
}

/**
 * Implements motion/02-stagger.md:
 * Items enter at opacity 0, scale 0.74 with alternating +/-offset convergence,
 * queued into a DOM-ordered rAF batch, animated once using CSS motion tokens,
 * and cleared after finishing so hover transforms work unimpeded.
 */
export function StaggerGrid({
  children,
  className = "",
  stepMs = 100,
  maxStagger = 8,
}: StaggerGridProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const rootStyles = getComputedStyle(document.documentElement);
    const easing =
      rootStyles.getPropertyValue("--kairo-ease-out-expo").trim() || "ease-out";
    const durRaw = rootStyles.getPropertyValue("--kairo-dur-card").trim();
    const duration = parseInt(durRaw, 10) || 1000;
    const offsetRaw = rootStyles
      .getPropertyValue("--kairo-stagger-offset")
      .trim();
    const offset = parseInt(offsetRaw, 10) || 30;

    const nodes = Array.from(container.children) as HTMLElement[];
    const vh = window.innerHeight;
    const queue: HTMLElement[] = [];
    let scheduled = false;

    const flush = () => {
      scheduled = false;
      const batch = queue
        .splice(0)
        .sort((a, b) => nodes.indexOf(a) - nodes.indexOf(b));

      batch.forEach((node, idx) => {
        const order = nodes.indexOf(node);
        const startX = order % 2 === 0 ? -offset : offset;
        const startY = order % 3 === 0 ? -offset : offset;
        const delay = Math.min(idx, maxStagger - 1) * stepMs;

        if (typeof node.animate === "function") {
          const anim = node.animate(
            [
              {
                opacity: 0.001,
                transform: `translate3d(${startX}px, ${startY}px, 0) scale(0.74)`,
              },
              {
                opacity: 1,
                transform: "translate3d(0, 0, 0) scale(1)",
              },
            ],
            {
              duration,
              delay,
              easing,
              fill: "both",
            }
          );
          anim.onfinish = () => {
            node.style.opacity = "";
            node.style.transform = "";
            anim.cancel();
          };
        } else {
          node.style.opacity = "1";
          node.style.transform = "none";
        }
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (el.dataset.staggered === "1") continue;
          el.dataset.staggered = "1";
          queue.push(el);
          if (!scheduled) {
            scheduled = true;
            window.requestAnimationFrame(flush);
          }
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < vh * 0.92) {
        node.dataset.staggered = "1";
        return;
      }
      node.style.opacity = "0.001";
      observer.observe(node);
    });

    return () => observer.disconnect();
  }, [stepMs, maxStagger]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
