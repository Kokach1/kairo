# Stat row with counting numbers

**What it is.** A band of three or four large numbers, each with a small uppercase label and one supporting line, sitting on an inverted green section. When the band enters the viewport the numbers count up from zero and settle on their final value, once, and stay there.

The client asked about this one by name, so this file gives the visual spec and `motion/06-counting-numbers.md` gives the mechanics.

## Anatomy

1. **Band.** Full width, background `--kairo-inverse-bg` (green-800) or `--kairo-green-900`, `padding-block: var(--kairo-section-y)`.
2. **Grid.** Four equal columns on desktop, two on tablet, one on mobile, separated by `1px` vertical hairlines at `rgba(255,255,255,0.14)`.
3. **Cell.** Centred stack, `32px` internal padding.
4. **Number.** `--kairo-text-stat` (`clamp(3rem, 6vw, 5.5rem)`), weight 800, tracking `-0.03em`, white, `tabular-nums`.
5. **Suffix.** Part of the number string: `+`, `%`, `k`. Kept in the same element so the width never jumps.
6. **Label.** `12px`, uppercase, `+0.14em`, white, `16px` above the number.
7. **Support line.** `15px / 1.5` at `rgba(255,255,255,0.72)`, `max-width: 22ch`, centred, `8px` under the label.

Order note: in the reference the number sits above the label. Put the number first. The visitor reads the magnitude, then finds out what it measures.

## Measurements

| Property | Value |
| --- | --- |
| Columns | 4 desktop, 2 tablet, 1 mobile |
| Cell padding | `32px 24px` |
| Number size | `clamp(3rem, 6vw, 5.5rem)` |
| Number line height | `1` |
| Divider | `1px solid rgba(255,255,255,0.14)` between cells |
| Label to number gap | `16px` |
| Support line width | `22ch` |
| Band padding | `var(--kairo-section-y)` |

## States

| State | Behaviour |
| --- | --- |
| Below viewport | Numbers render as `0` with their suffix. They never show the final value early |
| 30% in view | Counting starts, cells staggered `300ms` apart |
| Counting | Value eases from 0 to final over `1500ms`, thousands separated (`47,000+`) |
| Settled | Final value, held indefinitely. Never counts down, never repeats |
| Reduced motion | Final value from first paint, no counting |
| No JavaScript | Server-rendered final value, no animation |

## Behaviour

- Trigger: `IntersectionObserver` at `threshold: 0.3` with `rootMargin: "0px 0px -20% 0px"`, so it fires when the band is properly in view rather than at its first pixel. It disconnects after firing.
- The counter animates the number, never the suffix, and formats with `toLocaleString` on every frame so `47,000` keeps its comma as it climbs.
- Duration `1500ms` per number, easing `easeOutQuad` (`1 - (1 - t)^2`). Fast at the start, long settle, no overshoot. An overshoot on a statistic reads as a bug.
- Stagger `300ms` between cells, left to right.
- The band does not pin and does not scroll-scrub. It is a one-shot in-view animation. The reference confirms this: the numbers fire on entry and hold.
- If the band re-enters the viewport later, nothing happens. The animation is once per page load.

## Implementation notes

```jsx
<section className="k-section-inverse">
  <div className="k-container grid grid-cols-1 gap-px bg-white/15 md:grid-cols-2 lg:grid-cols-4">
    {stats.map((s) => (
      <div key={s.label} className="bg-[var(--kairo-inverse-bg)] px-6 py-8 text-center">
        <CountUp value={s.value} suffix={s.suffix} className="k-stat-number" />
        <p className="mt-4 text-[12px] font-semibold uppercase tracking-[0.14em]">{s.label}</p>
        <p className="mx-auto mt-2 max-w-[22ch] text-[15px] leading-relaxed text-white/[0.72]">{s.note}</p>
      </div>
    ))}
  </div>
</section>
```

`CountUp` is in `motion/reference/Counter.jsx`.

## Do not

- Do not count a number that is not a whole number of things. "12.4 years" ticking up looks like a loading spinner.
- Do not run the animation again on scroll back. It reads as a glitch.
- Do not put the counters in a pinned section. They are a single beat, not a sequence.
- Do not set a fixed width on the number to stop it jittering. Use `tabular-nums` instead.
