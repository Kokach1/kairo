# Counting numbers

**What it is.** A number that starts at zero, climbs to its final value over about a second and a half, and holds there. It plays once, when the stat band enters the viewport. It does not pin, it does not scrub with scroll, and it does not replay.

The client asked about this one by name, so this file is the full specification.

## The specification

| Property | Value |
| --- | --- |
| Trigger | `IntersectionObserver` on the stat row |
| Threshold | `0.3` (the row must be 30% visible) |
| Root margin | `0px 0px -20% 0px` (so it waits until the row is properly on screen) |
| Fires | Once. The observer disconnects on the first intersection |
| Start value | `0`, with the suffix already in place |
| End value | The exact number from the markup, formatted with thousands separators |
| Duration | `1500ms` per number |
| Stagger | `300ms` between numbers, left to right |
| Easing | `easeOutQuad`: `1 - (1 - t)^2` |
| Formatting | `toLocaleString()` on every frame, so `47000` reads `47,000` as it climbs |
| Suffix | Parsed from the markup and never animated: `+`, `%`, `k`, `m` |
| Hold | The final value stays until the page is left. No countdown, no loop |
| Pinning | None. The row scrolls normally |

## Why those numbers

- **1500ms** is long enough to read the climb and short enough that the visitor is not waiting for a number. Below `800ms` the digits blur; above `2500ms` it feels slow and broken.
- **`easeOutQuad`**, not a bouncy curve. A statistic that overshoots its own value reads as a bug. Quadratic ease-out decelerates cleanly and lands exactly on the number.
- **`300ms` stagger** makes the row read as a sequence, which is how the eye scans four numbers. Stagger less and they fire together; stagger more and the fourth number starts after the first has finished.
- **`0.3` threshold with a `-20%` bottom margin** means the animation starts when the band is genuinely in view, not when its top edge clips the bottom of the screen.

## The exact algorithm

```
parse(raw) -> { value, suffix }
  value  = parseInt(raw with every non-digit removed)
  suffix = raw with digits, commas and spaces removed

onIntersectOnce():
  reset every counter to "0" + suffix        // in case of a late text swap
  for each counter at index i:
    setTimeout(() => animate(counter), i * 300)

animate(el):
  start = performance.now()
  tick(now):
    t = min(1, (now - start) / 1500)
    eased = 1 - (1 - t) ** 2
    el.textContent = Math.floor(eased * value).toLocaleString() + suffix
    if t < 1: requestAnimationFrame(tick)
    else: el.textContent = value.toLocaleString() + suffix   // exact, no rounding
```

Three details in that algorithm matter:

1. **The final frame writes the exact value**, not `Math.floor(eased * value)`. Otherwise a rounding error leaves `46,999+` on screen.
2. **`toLocaleString` runs on every frame**, so the comma appears at the right moment rather than jumping in at the end.
3. **The counter is reset to zero at the moment of trigger**, not only at mount. If the page swaps content after load, a stale final value would otherwise flash before the animation.

## Markup contract

```html
<div class="k-stat-number" data-count="47000" data-suffix="+">47,000+</div>
```

The element contains its final, formatted value in the HTML. That means a visitor with JavaScript disabled, or a crawler, sees `47,000+`. The script zeroes it only once it knows it can animate.

## Reduced motion

The number is written to its final value immediately, with no interval and no animation. Nothing is left at zero.

## What not to do

- Do not pin the band. The reference does not pin it, and pinning turns a one-beat statistic into a section the visitor has to scroll through.
- Do not count on every scroll pass. Once per page load.
- Do not animate a decimal. `4.7` ticking through `2.3`, `3.9` looks like a loading state.
- Do not count a number with a unit inside it (`2 weeks`). Split the unit into the suffix and keep the digits clean.
- Do not animate the width. Use `font-variant-numeric: tabular-nums` so the digits do not shift the line.

## Reference code

`motion/reference/Counter.jsx` implements exactly the above, including the reduced-motion branch and the exact final frame.
