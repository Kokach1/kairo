# Pinned sections

**What it is.** A section that holds still while its content moves sideways as the visitor scrolls. The page's vertical scroll becomes the timeline for horizontal travel. Two references use it: one for a gallery of trips, one for a set of process drawers that slide across as you scroll.

## The mechanics

| Property | Value |
| --- | --- |
| Trigger | The section's top reaches the viewport top |
| Pin | Section fixed for the duration of the horizontal travel |
| Travel distance | The track's scroll width minus the viewport width, multiplied by `1` on desktop and `1.8` on mobile (a slower, shorter-feeling travel on a narrow screen) |
| Easing | `linear`. The scroll is the clock |
| End | When the track's right edge meets the viewport's right edge, unpin |
| Content inside | Can run its own reveals, keyed to the horizontal position, not the vertical one |

## Two ways to build it

**Route A, no library.** A sticky wrapper with a long spacer:

```css
.k-pin { position: relative; }
.k-pin__sticky { position: sticky; top: 0; height: 100svh; overflow: clip; }
.k-pin__track { display: flex; height: 100%; will-change: transform; }
```

```js
// inside the page scroll loop
const pin = document.querySelector('.k-pin');
const track = pin.querySelector('.k-pin__track');
const rect = pin.getBoundingClientRect();
const scrollable = pin.offsetHeight - window.innerHeight;
const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
const maxX = track.scrollWidth - window.innerWidth;
track.style.transform = `translate3d(${-progress * maxX}px,0,0)`;
```

Give `.k-pin` a height of `100svh + maxX`, or the visitor scrolls past before the track finishes. This route is about thirty lines and has no dependency.

**Route B, a scroll library.** If the project already ships one (GSAP with ScrollTrigger, or Framer Motion's `useScroll`), use it and set `scrub: true` so the horizontal position is a direct function of scroll. Do not add a library only for this.

## What moves inside a pinned section

- A heading block can travel further than the cards, so the title clears faster than the gallery. Two speeds inside one pin is what gives it depth.
- Per-item reveals keyed to the horizontal position: an item animates when its left edge crosses `50%` of the viewport width, not when it enters the section.
- Text inside a drawer can split and blur in as the drawer arrives: characters from `blur(5px)`, `2000ms`, `expo.out`, `20ms` stagger; lines from `y: 40px, blur(20px)`, `1500ms` stagger.

## Mobile

Two options, pick one per section:

1. Keep the pin, with a `1.8x` longer travel so the movement is slower and the cards are readable.
2. Drop the pin below `768px` and make the track a native horizontal scroller with `scroll-snap-type: x mandatory`. This is the safer choice, and it keeps the section usable with one thumb.

Whichever you pick, the section must never trap the visitor: vertical scrolling must always be able to leave it.

## Accessibility

- The pinned section must not steal keyboard scrolling. `Tab` through the cards moves the track as focus advances, so the focused card is always visible.
- Provide a visible "next" and "previous" control on the section. A visitor who cannot scroll with momentum needs a way through.
- The section reads in DOM order as a list. Pinning is visual only.

## Reduced motion

No pin. The track becomes a normal horizontal scroller with snap points, or a wrapped grid. The content is identical, only the movement goes.

## Do not

- Do not pin more than one section per page. Two pins in a row and the visitor loses the sense of how long the page is.
- Do not pin on a section shorter than the viewport. The pin has nowhere to hold.
- Do not compute the travel distance once. Recalculate on resize and after fonts load, or the track stops short or overruns.
