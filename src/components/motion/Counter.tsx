"use client";

/**
 * Counter & StatRow
 * Adapted directly from kairo-ui-kit/motion/reference/Counter.jsx
 * and override O-J (supports 2 to 4 honest stats from client answers).
 */

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { StatItem } from "@/content/types";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const DURATION_MS = 1500;
const STAGGER_MS = 300;
const THRESHOLD = 0.3;
const ROOT_MARGIN = "0px 0px -20% 0px";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const easeOutQuad = (t: number) => 1 - (1 - t) * (1 - t);
const format = (n: number) => Math.floor(n).toLocaleString();

interface CounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  delay?: number;
  className?: string;
  as?: React.ElementType;
}

export default function Counter({
  value,
  suffix = "",
  duration = DURATION_MS,
  delay = 0,
  className = "",
  as: Tag = "span",
}: CounterProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [display, setDisplay] = useState(() => `${format(value)}${suffix}`);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) {
      setDisplay(`${format(value)}${suffix}`);
      setStarted(true);
    }
  }, [value, suffix]);

  useIsoLayoutEffect(() => {
    if (started) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    setDisplay(`0${suffix}`);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setStarted(true);
      },
      { threshold: THRESHOLD, rootMargin: ROOT_MARGIN }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [suffix, started]);

  useEffect(() => {
    if (!started || prefersReducedMotion()) return;

    let raf = 0;
    let timeout = 0;
    const start = performance.now() + delay;

    const tick = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, Math.max(0, elapsed / duration));

      if (t >= 1) {
        setDisplay(`${format(value)}${suffix}`);
        return;
      }

      setDisplay(`${format(easeOutQuad(t) * value)}${suffix}`);
      raf = requestAnimationFrame(tick);
    };

    timeout = window.setTimeout(() => {
      raf = requestAnimationFrame(tick);
    }, delay);

    return () => {
      window.clearTimeout(timeout);
      cancelAnimationFrame(raf);
    };
  }, [started, value, suffix, duration, delay]);

  return (
    <Tag
      ref={ref}
      className={className}
      style={{ fontVariantNumeric: "tabular-nums" }}
      aria-label={`${format(value)}${suffix}`}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}

export function StatRow({
  stats,
  className = "",
}: {
  stats: StatItem[];
  className?: string;
}) {
  if (!stats.length) return null;

  const colClass =
    stats.length === 2
      ? "md:grid-cols-2"
      : stats.length === 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2 lg:grid-cols-4";

  return (
    <div className={`k-stat-grid ${colClass} ${className}`}>
      {stats.map((stat, i) => (
        <div key={stat.label} className="k-stat-cell">
          <Counter
            value={stat.value}
            suffix={stat.suffix}
            delay={i * STAGGER_MS}
            className="k-stat-number k-stat-cell__num"
          />
          <p className="k-stat-cell__label">{stat.label}</p>
          {stat.note ? <p className="k-stat-cell__note">{stat.note}</p> : null}
        </div>
      ))}
    </div>
  );
}
