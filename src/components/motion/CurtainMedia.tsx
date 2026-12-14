"use client";

import React, { useEffect, useRef, useState } from "react";

interface CurtainMediaProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Form 1 curtain reveal from motion/04-clip-path-reveals.md:
 * Two half-width panels at scaleX(1) open outwards at threshold 0.4 over --kairo-dur-reveal,
 * while the media settles from scale(1.03) to scale(1).
 */
export function CurtainMedia({ children, className = "" }: CurtainMediaProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setRevealed(true);
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`k-curtain ${revealed ? "is-revealed" : ""} ${className}`}
    >
      {children}
    </div>
  );
}
