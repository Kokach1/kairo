"use client";

/**
 * Reveal
 * Adapted directly from kairo-ui-kit/motion/reference/Reveal.jsx.
 * Plays once on entering the viewport, then clears its own transform so a
 * later hover transform is not blocked.
 * Reads durations and easings from CSS motion tokens.
 */

import React, { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const VARIANTS = {
  block: {
    from: {
      opacity: 0.001,
      transform: "translate3d(0, var(--kairo-lift), 0)",
      filter: "none",
    },
    durationVar: "var(--kairo-dur-reveal)",
    easingVar: "var(--kairo-ease-out-quart)",
  },
  blur: {
    from: {
      opacity: 0.001,
      transform: "translate3d(0, var(--kairo-lift), 0)",
      filter: "blur(var(--kairo-blur-in))",
    },
    durationVar: "var(--kairo-dur-reveal-long)",
    easingVar: "var(--kairo-ease-out-expo)",
  },
  fade: {
    from: { opacity: 0.001, transform: "none", filter: "none" },
    durationVar: "var(--kairo-dur-fade)",
    easingVar: "var(--kairo-ease-standard)",
  },
} as const;

export type RevealVariant = keyof typeof VARIANTS;

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  threshold?: number;
  rootMargin?: string;
  as?: React.ElementType;
  className?: string;
}

export default function Reveal({
  children,
  variant = "block",
  delayMs = 0,
  threshold = 0,
  rootMargin = "0px 0px -150px 0px",
  as: Tag = "div",
  className = "",
  style: styleProp,
  ...rest
}: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(true);
  const [armed, setArmed] = useState(false);
  const spec = VARIANTS[variant] ?? VARIANTS.block;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setRevealed(true);
      setArmed(false);
      return;
    }

    const rect = el.getBoundingClientRect();
    const triggerBottom = window.innerHeight - 100;
    if (rect.top <= triggerBottom) {
      setRevealed(true);
      return;
    }

    setArmed(true);
    setRevealed(false);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setRevealed(true);
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const isFinal = revealed || !armed || prefersReducedMotion();
  const delayExpr = delayMs > 0 ? "var(--kairo-stagger-base)" : "0s";

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...styleProp,
        ...(isFinal
          ? { opacity: 1, transform: "none", filter: "none" }
          : spec.from),
        transition:
          armed && revealed
            ? `opacity ${spec.durationVar} ${spec.easingVar} ${delayExpr}, transform ${spec.durationVar} ${spec.easingVar} ${delayExpr}, filter ${spec.durationVar} ${spec.easingVar} ${delayExpr}`
            : "none",
        willChange: isFinal ? "auto" : "opacity, transform, filter",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

export function StaggerGroup({
  children,
  step = 100,
  max = 8,
  ...rest
}: {
  children: React.ReactNode;
  step?: number;
  max?: number;
} & Omit<RevealProps, "children" | "delayMs">) {
  const items = React.Children.toArray(children);
  return (
    <>
      {items.map((child, i) => {
        const key =
          React.isValidElement(child) && child.key != null ? child.key : i;
        return (
          <Reveal key={key} delayMs={Math.min(i, max - 1) * step} {...rest}>
            {child}
          </Reveal>
        );
      })}
    </>
  );
}
