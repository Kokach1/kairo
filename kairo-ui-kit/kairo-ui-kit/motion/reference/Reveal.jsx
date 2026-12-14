/**
 * Reveal
 * The in-view reveal wrapper. Plays once, then clears its own transform so a
 * later hover transform is not blocked.
 * Spec: motion/01-scroll-reveal.md
 *
 * <Reveal>              block: y 40px + fade, 900ms
 * <Reveal variant="blur">  heading: y 40px + blur(20px) + fade, 1600ms
 * <Reveal delay={150}>  stagger by passing an index-based delay
 */

import { useEffect, useRef, useState } from "react";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const VARIANTS = {
  block: {
    from: { opacity: 0, transform: "translate3d(0, 40px, 0)", filter: "none" },
    to: { opacity: 1, transform: "translate3d(0, 0, 0)", filter: "none" },
    duration: 900,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)", // out-quart
  },
  blur: {
    from: {
      opacity: 0,
      transform: "translate3d(0, 40px, 0)",
      filter: "blur(20px)",
    },
    to: { opacity: 1, transform: "translate3d(0, 0, 0)", filter: "blur(0px)" },
    duration: 1600,
    easing: "cubic-bezier(0.16, 1, 0.3, 1)", // out-expo
  },
  fade: {
    from: { opacity: 0, transform: "none", filter: "none" },
    to: { opacity: 1, transform: "none", filter: "none" },
    duration: 700,
    easing: "cubic-bezier(0.4, 0, 0.2, 1)",
  },
};

export default function Reveal({
  children,
  variant = "block",
  delay = 0,
  threshold = 0,
  rootMargin = "0px 0px -150px 0px",
  as: Tag = "div",
  className = "",
  style: styleProp,
  ...rest
}) {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(false);
  const spec = VARIANTS[variant] ?? VARIANTS.block;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      setRevealed(true);
      return;
    }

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

  return (
    <Tag
      ref={ref}
      className={className}
      style={{
        ...styleProp,
        // The end state is the default when reduced motion is on, so the
        // page is complete before any script runs.
        ...(revealed || prefersReducedMotion()
          ? { opacity: 1, transform: "none", filter: "none" }
          : spec.from),
        transition: revealed
          ? `opacity ${spec.duration}ms ${spec.easing} ${delay}ms, transform ${spec.duration}ms ${spec.easing} ${delay}ms, filter ${spec.duration}ms ${spec.easing} ${delay}ms`
          : "none",
        willChange: revealed ? "auto" : "opacity, transform, filter",
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * StaggerGroup
 * Wraps a grid so each child reveals 100ms after the one before it.
 * Only the first eight children get their own delay; the rest arrive together,
 * so the last card never lands a second late.
 */
export function StaggerGroup({ children, step = 100, max = 8, ...rest }) {
  const items = Array.isArray(children) ? children : [children];
  return (
    <>
      {items.map((child, i) => (
        <Reveal key={child?.key ?? i} delay={Math.min(i, max - 1) * step} {...rest}>
          {child}
        </Reveal>
      ))}
    </>
  );
}
