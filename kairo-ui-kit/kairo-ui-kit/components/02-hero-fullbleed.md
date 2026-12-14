# Full-bleed hero

**What it is.** A viewport-height opening section carrying one media slot edge to edge, a scrim, an eyebrow, one display line and a lead, with the content sitting at the bottom of the frame. Two of the references put the text bottom-left and let the top two thirds stay open, which is what makes the opening feel like a place rather than a banner. One of them stacks several media panels that fly in from above and below on load and settle into fixed slots around the text.

## Anatomy

1. **Section.** `min-height: 100svh` (not `100vh`, so mobile browser chrome does not crop it), `overflow: clip`.
2. **Media slot.** Absolute, inset 0. Aspect ratio `16:9` minimum, `object-fit: cover`, `object-position: center 40%` so faces and horizons survive the crop. One slot is enough. If the client wants the multi-panel opening, see the variant below.
3. **Scrim.** Two stacked gradients, both from `--kairo-scrim-strong` and `--kairo-scrim-side`, so the text corner is always the darkest point regardless of what is behind it. Never place text on media without one.
4. **Content block.** Absolute or grid-positioned to the bottom-left, inside the container, `padding-bottom` clearing the scroll cue.
5. **Eyebrow.** `--kairo-text-eyebrow`, uppercase, `+0.14em`, white.
6. **Display line.** `--kairo-text-display-xl`, weight 800, tracking `-0.03em`, `max-width: 12ch`, two or three lines by design.
7. **Lead.** `--kairo-text-lead` at `rgba(255,255,255,0.86)`, `max-width: 28rem`, one or two sentences.
8. **Scroll cue.** A 54px circle with a dashed 1px white border and a small arrow, plus an optional label at `12px` uppercase. Sits at the bottom-left gutter.
9. **Bottom gradient.** A final `120px` gradient to transparent-green at the very bottom so the hero hands off to the next section without a hard edge.

## Measurements

| Property | Value |
| --- | --- |
| Height | `min-height: 100svh` |
| Content bottom offset | `clamp(3rem, 6vw, 5.5rem)` from the section bottom |
| Content left offset | `var(--kairo-gutter)` |
| Display line width | `max-width: 12ch` |
| Lead width | `max-width: 28rem` |
| Eyebrow to display gap | `16px` |
| Display to lead gap | `20px` |
| Scrim, bottom | `0.86` green-900 at 0%, `0.20` at 55%, `0` at 100% |
| Scrim, side | `0.78` at 0%, `0.35` at 45%, `0.02` at 70% |
| Scroll cue | `54px` circle, `1px dashed rgba(255,255,255,0.65)` |

## States

| State | Behaviour |
| --- | --- |
| On load | Media at `scale(1.04)`, settling to `1` over `1200ms` `--kairo-ease-out-quart`. Headline words rise in, see `motion/01-scroll-reveal.md` |
| Scrolled 0 to 100% of hero | Media translates up at `0.15x` scroll speed (parallax), scrim stays fixed to the section |
| Reduced motion | No scale, no parallax, no word stagger. Headline visible immediately |
| Media fails to load | The section falls back to `--kairo-green-900` and the text stays readable, because the scrim is on the section, not on the media |

## The multi-panel variant

If the client wants the more theatrical opening: five media slots, one large centred panel at `40vw` wide entering from `translateY(-100svh)`, and two smaller `15vw` panels entering from `translateY(100svh)` at the left and right, plus one more low left. On load, each travels to its resting position over `1200ms` `--kairo-ease-in-out-expo` with a `60ms` stagger. The text block sits above them at `z-index: 3`. On scroll, the panels drift apart at different speeds, `0.1x` to `0.25x`. On mobile, collapse to the single-slot version: five panels at 375px wide is noise.

## Behaviour

- The cue scrolls to the first section after the hero on click, not to the page bottom.
- The hero must not trap focus or lock scroll. It is a section, not a modal.
- If the media is a video, it plays muted, looped, `playsinline`, and pauses when the section leaves the viewport (IntersectionObserver at 0.25). The poster frame is the first frame, not a separate load.
- The next section overlaps the hero by `-1px` or carries its own background, so no seam shows on iOS Safari.

## Do not

- Do not use `100vh` alone. On iOS it overflows and pushes the cue off screen.
- Do not centre the text. Every reference anchors to a corner, which is what leaves the frame feeling open.
- Do not put the display line over a busy part of the media without checking the darkest and lightest frame. The scrim exists because media cannot be controlled.
