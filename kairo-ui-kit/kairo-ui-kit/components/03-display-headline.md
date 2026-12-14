# Oversized display headline block

**What it is.** A statement section built around one enormous line of type, usually with the second line indented, a short paragraph under it, and a hairline rule that draws itself as the section scrolls. It is the page's loudest moment after the hero, and it is used once per page.

## Anatomy

1. **Section.** Full width, `padding-block: var(--kairo-section-y)`, background `--kairo-bg` or inverted.
2. **Eyebrow.** Optional, `12px` uppercase above the line.
3. **Display line.** Two lines, the second offset. `--kairo-text-display-xl`, weight 800, tracking `-0.03em`, `line-height: 0.95`.
4. **Indent.** The second line is offset by `7.5vw` from the first. This single misalignment is what makes the block feel composed rather than centred.
5. **Rule.** A `2px` horizontal rule sitting `-4vw` below the display line, starting at `-7vw` from the indent's left edge, drawing from `scaleX(0)` to `scaleX(1)` as the section scrolls through.
6. **Body.** One paragraph, `--kairo-text-lead`, `max-width: 30em`, placed either under the display line or in the opposite column at `48%`.
7. **Optional CTA.** One text link with an arrow, not a filled button. The section is a statement, not a form.

## Measurements

| Property | Value |
| --- | --- |
| Display size | `clamp(3rem, 8vw, 7rem)` |
| Line height | `0.95` |
| Tracking | `-0.03em` |
| Second line indent | `7.5vw` |
| Rule thickness | `2px`, colour `--kairo-green-600` or white |
| Rule offset below line | `-4vw` (a negative margin, so it tucks under the descenders) |
| Body width | `30em` |
| Body size | `1.375rem / 1.55 / 300` |
| Column split when side by side | `58% / 42%` with `48px` gap |

## States

| State | Behaviour |
| --- | --- |
| Entering view | Words rise from `y: 2em` with `rotate: 0.8deg` and `x: -30px`, to zero, `1000ms` `--kairo-ease-out-expo`, `stagger: 200ms` between words. Line masks hide the travel |
| Scrolling through | Rule scales from 0 to 1 across the section's full height, linear against scroll |
| Reduced motion | Line visible at rest, rule at `scaleX(1)`, no stagger |
| Inverted section | Text white, rule white at 40%, body `rgba(255,255,255,0.72)` |

## Behaviour

- The headline is split into lines, then words. Lines are wrapped in an `overflow: hidden` mask so words rise out of a solid edge instead of appearing over the line above.
- The split happens once, after fonts are ready. Splitting before the font loads measures the wrong line breaks and leaves gaps.
- The rule uses a CSS custom property `--progress` set by a scroll listener, not a scroll animation library. `transform: scaleX(var(--progress))` with `transform-origin: left`.
- The block never animates on every frame beyond the rule. Text movement is one-shot.

## Implementation notes

```css
.k-display-rule {
  height: 2px;
  background: var(--kairo-green-600);
  transform: scaleX(var(--progress, 0));
  transform-origin: left center;
}
```

```js
// one scroll listener for the whole page, not one per block
const el = document.querySelector('[data-rule]');
const io = new IntersectionObserver(([entry]) => {
  if (!entry.isIntersecting) return;
  // progress is set in the page-level rAF scroll loop
}, { threshold: 0 });
```

## Do not

- Do not use this block more than once per page. Two oversized statements cancel each other out.
- Do not set it centred. The indent and the left alignment are the design.
- Do not let the display line wrap to four lines on a laptop. Cap it at `12ch` and cut the copy instead.
