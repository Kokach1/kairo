# Header scroll behaviour

**What it is.** The rule set for how the header changes as the page scrolls. It starts invisible over a hero, becomes solid white after a threshold, and can hide while the visitor scrolls down so more of the page is visible.

All three references do the first part. One also flips the whole page's theme at the halfway point of the document, which is worth copying only on long editorial pages.

## The states

| State | Trigger | Header background | Text and icons | Logo |
| --- | --- | --- | --- | --- |
| Over hero | Scroll position above `hero height - header height` | transparent | white | white version |
| Scrolled | Scroll position past `40px` | `--kairo-white` | ink, links `--kairo-ink-muted` at rest | green version |
| Hidden | Scrolling down, past `320px` | same as scrolled | same | same |
| Revealed | Scrolling up by `8px` or more | same as scrolled | same | same |
| Menu open | Any scroll position | solid, locked | ink | green version |

The transition between transparent and solid runs over `400ms` `--kairo-ease-standard` on `background-color`, `color` and `border-color`. Nothing moves, nothing resizes.

## Measurements

| Property | Value |
| --- | --- |
| Solid threshold | `40px` of scroll |
| Hide threshold | `320px` of scroll, downward only |
| Reveal delta | `8px` upward before the header returns |
| Transition | `400ms` `--kairo-ease-standard` |
| Hide transform | `translateY(-100%)` over `300ms` `--kairo-ease-in-out-expo` |
| Border when solid | `1px solid --kairo-line` on the bottom edge only |

## Behaviour

- The scroll listener is passive, and the class toggle happens inside a `requestAnimationFrame` loop, not directly in the handler. A handler that writes to the DOM on every scroll event is the usual cause of a stuttering header.
- Detect direction with a small delta accumulator: compare the current `scrollY` with the value at the last state change, not with the previous frame, otherwise a trackpad's micro-jitter flickers the header.
- Never hide the header while a menu or a modal is open, while the user is at the top of the page, or when the focused element is inside the header.
- The body does not shift when the header hides. The header is `position: fixed`, so nothing reflows.
- On a page with no hero (a listing or a legal page), the header starts in the solid state and never goes transparent. Set a `data-hero="false"` attribute on the layout and read it once.
- The mega panel closes on scroll. One reference disables pointer events on the panel while the page is scrolling, which prevents a half-open panel following the pointer.

## The theme flip, if the client wants it

One reference toggles a `is-light` class on the body once the reader passes 50% of the document, switching text from white to ink as the page moves from a dark opening to a light body. If you build it:

- Use a single scroll progress calculation, `scrollTop / (scrollHeight - innerHeight)`.
- Flip at `0.5`, with the same `400ms` transition.
- Every section must be legible in both themes, which means every section must set its own text colour rather than inheriting. If that is not true, do not build it.
- Reset the class on route change and on resize.

## Implementation notes

```js
let lastY = window.scrollY;
let ticking = false;

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    const down = y > lastY;
    document.body.classList.toggle('is-scrolled', y > 40);
    document.body.classList.toggle('is-hidden', down && y > 320 && !menuOpen);
    lastY = y;
    ticking = false;
  });
}
window.addEventListener('scroll', onScroll, { passive: true });
```

## Do not

- Do not animate `height`, `padding` or `font-size` on the header. Only colour and transform.
- Do not hide the header on mobile while the visitor is mid-form. The enquiry button lives there.
- Do not use `scroll` events to compute layout values that `IntersectionObserver` can give you. Use the observer for "past the hero", and the scroll listener only for direction.
