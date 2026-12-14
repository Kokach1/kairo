# Scroll reveal

**What it is.** The base animation of the whole site. A block starts `40px` low and transparent, and when it enters the viewport it rises to its position and fades in over about a second. Every section, card and heading uses a version of it.

The reference set uses three variants of the same idea, and the difference between them matters.

## Variant A: block reveal (default)

| Property | Value |
| --- | --- |
| Trigger | `IntersectionObserver`, `threshold: 0`, `rootMargin: "0px 0px -150px 0px"` |
| Fires | Once, then the observer disconnects |
| Start | `opacity: 0`, `translateY(40px)` |
| End | `opacity: 1`, `translateY(0)` |
| Duration | `900ms` to `2000ms`. Use `900ms` for a block, `2000ms` for a large band |
| Easing | `--kairo-ease-out-expo`, `cubic-bezier(0.16, 1, 0.3, 1)` |
| Stagger | `150ms` between siblings, batched 10 at a time |
| After | `clearProps` the transform so a later hover transform is not fighting it |

The negative bottom `rootMargin` is what makes it feel right: the block starts revealing when it is `150px` inside the viewport, not when its first pixel appears. Without it, everything animates at the very bottom edge and the page feels restless.

## Variant B: heading reveal with blur

| Property | Value |
| --- | --- |
| Trigger | `top 80%` of the viewport, or immediately if the heading is already above that line on load |
| Start | `opacity: 0`, `translateY(40px)`, `filter: blur(20px)` |
| End | `opacity: 1`, `translateY(0)`, `filter: blur(0)` |
| Duration | `1600ms` |
| Easing | `--kairo-ease-out-expo` |
| Fires | Once |

The blur is the part that sells it. Text arriving out of focus reads as a camera settling rather than a box sliding. Keep the blur on headings only: on body copy it costs legibility and GPU time for no gain.

## Variant C: word by word

| Property | Value |
| --- | --- |
| Split | Lines, then words. Each line wrapped in an `overflow: hidden` mask |
| Start | `x: -30px`, `y: 2em`, `rotate: 0.8deg` |
| End | `x: 0`, `y: 0`, `rotate: 0` |
| Duration | `1000ms` per word, `800ms` on a hero |
| Stagger | `200ms` between words, `100ms` on a hero |
| Easing | `power3.out`, about `cubic-bezier(0.215, 0.61, 0.355, 1)` |
| Fires | Once, at `threshold: 0.2`, `rootMargin: "0px 0px -10% 0px"` |

The slight `x` offset and the `0.8deg` rotation are what stop it looking mechanical. Each word arrives from a slightly different place, so the line assembles rather than sliding as a unit.

## Behaviour details

- Split the heading only after `document.fonts.ready` resolves. Splitting before the font loads measures the wrong line breaks, and the masks end up in the wrong place.
- Hide the heading with `visibility: hidden` until the split is done, not `opacity: 0`, so it cannot flash unsplit. A `<noscript>` rule restores it.
- If the split library is missing, restore the heading's plain styles and continue. The page must never be left invisible because an animation failed.
- After the animation, remove the transform so a later CSS hover transform works. Leaving `transform: translateY(0)` inline blocks it.
- Reveal the block, not its children. One observer per block, not one per line.

## Reduced motion

| Element | Behaviour |
| --- | --- |
| Block | Visible at its final position from first paint, no observer attached |
| Heading | Visible, no blur, no split |
| Word by word | Visible as normal text, no masks |

The check is `window.matchMedia('(prefers-reduced-motion: reduce)').matches`, read once at mount, and the CSS in `tokens/motion.css` backs it up by zeroing every duration.

## Reference code

`motion/reference/Reveal.jsx` is the wrapper. Use it like this:

```jsx
<Reveal>
  <h2 className="k-h2">A week that changes the year</h2>
</Reveal>

<Reveal variant="blur" delay={100}>
  <p className="k-lead">...</p>
</Reveal>
```

## Do not

- Do not reveal above-the-fold content on load with a `0ms` delay chain. The hero has its own entrance; everything below the fold waits for scroll.
- Do not use `scroll` events to detect entry. It is the wrong tool and it costs a frame per scroll event.
- Do not animate `opacity` from `0` on a full-bleed section. The page background flashes through. Start at `0.001` or animate a child.
