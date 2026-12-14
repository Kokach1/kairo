/**
 * Counter
 * The counting number from the stat row. Plays once, in view, then holds.
 * Spec: motion/06-counting-numbers.md
 *
 * <Counter value={47000} suffix="+" className="k-stat-number" />
 */

import { useEffect, useLayoutEffect, useRef, useState } from "react";

// Layout effect on the client, plain effect on the server, so zeroing the
// counter happens before the browser paints and never flashes the final value.
const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const DURATION_MS = 1500;
const STAGGER_MS = 300;
const THRESHOLD = 0.3;
const ROOT_MARGIN = "0px 0px -20% 0px";

const prefersReducedMotion = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// 1 - (1 - t)^2. Fast away from zero, clean landing, no overshoot.
const easeOutQuad = (t) => 1 - (1 - t) * (1 - t);

const format = (n) => Math.floor(n).toLocaleString();

export default function Counter({
  value,
  suffix = "",
  duration = DURATION_MS,
  delay = 0,
  className = "",
  as: Tag = "span",
}) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(() =>
    // Server render and no-JS render both show the final value.
    `${format(value)}${suffix}`
  );
  const [started, setStarted] = useState(false);

  // Reduced motion: final value, immediately, no observer.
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

    // Hold at zero until the row is genuinely in view. Runs before paint, so
    // the visitor never sees the final value flash first.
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

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, Math.max(0, elapsed / duration));

      if (t >= 1) {
        // The exact final frame. Never rely on the eased value here.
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
      // The live region is deliberately absent: a number ticking is not an
      // announcement, and screen readers get the final value from aria-label.
      aria-label={`${format(value)}${suffix}`}
    >
      <span aria-hidden="true">{display}</span>
    </Tag>
  );
}

/**
 * StatRow
 * The band that holds four counters and staggers them 300ms apart.
 *
 * <StatRow stats={[{ value: 47000, suffix: "+", label: "Guests guided", note: "..." }]} />
 */
export function StatRow({ stats, className = "" }) {
  return (
    <div
      className={`grid grid-cols-1 gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-4 ${className}`}
    >
      {stats.map((stat, i) => (
        <div key={stat.label} className="px-6 py-8 text-center">
          <Counter
            value={stat.value}
            suffix={stat.suffix}
            delay={i * STAGGER_MS}
            className="k-stat-number"
          />
          <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-white">
            {stat.label}
          </p>
          {stat.note ? (
            <p className="mx-auto mt-2 max-w-[22ch] text-[15px] leading-relaxed text-white/[0.72]">
              {stat.note}
            </p>
          ) : null}
        </div>
      ))}
    </div>
  );
}
