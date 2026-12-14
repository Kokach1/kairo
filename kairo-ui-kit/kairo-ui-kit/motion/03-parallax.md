# Parallax

**What it is.** Media that moves at a different speed from the page as it scrolls. Three forms appear in the references, and they are used for different things.

## Form 1: image montage drift

Used for a stacked set of images inside one block. Each layer moves a small percentage of its own height, in opposite directions, scrubbed directly by scroll.

| Property | Primary layer | Secondary layer | Tertiary layer |
| --- | --- | --- | --- |
| Start `yPercent` | `5` | `-5` | `-5` |
| End `yPercent` | `-5` | `5` | `10` |
| Trigger | `top bottom` | `top bottom` | `top bottom` |
| End trigger | `bottom top` | `bottom top` | `bottom top` |
| Scrub | `true` (tied to scroll, no duration) | `true` | `true` |
| Easing | `linear` (the scroll is the clock) | `linear` | `linear` |

The `yPercent` values are small on purpose. At `10%` the image still reads as a picture; at `30%` it reads as a broken layout.

## Form 2: hero and section media

| Property | Value |
| --- | --- |
| Start | `translateY(0)` |
| End | `translateY(-15% of the section height)` |
| Trigger | Section `top bottom` to `bottom top` |
| Scrub | `true` |
| Easing | `linear` |

Applied to the media inside a full-bleed hero or a wide image band. The media is taller than its container by the travel distance, `height: 115%` with `top: -7.5%`, so the drift never exposes an edge.

## Form 3: carousel slide parallax

Inside a horizontal carousel, slides carry per-element offsets that resolve as the slide passes through the viewport:

| Element | `parallaxY` | Scale | Opacity |
| --- | --- | --- | --- |
| Slide title | `-80px` | none | fades out as the slide leaves |
| Primary image | none | `1.3` to `1` | `0` to `1` |
| Secondary image | none | `1.15` to `1` | `0` to `1` |

The title moving up while the image settles creates depth without any real 3D.

## How to build it without a library

One scroll loop for the whole page, one `requestAnimationFrame`:

```js
const layers = [...document.querySelectorAll('[data-parallax]')];
let ticking = false;

function frame() {
  const vh = window.innerHeight;
  for (const el of layers) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > vh) continue; // off screen, skip
    const progress = (rect.top + rect.height / 2 - vh / 2) / vh; // -1 to 1
    const amount = Number(el.dataset.parallax || 8);
    el.style.transform = `translate3d(0, ${progress * amount * -1}px, 0)`;
  }
  ticking = false;
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(frame);
}
window.addEventListener('scroll', onScroll, { passive: true });
```

Rules for that loop: skip off-screen elements before doing any maths, use `transform` only, never read `getBoundingClientRect` twice for the same element in one frame, and mark the elements with `will-change: transform` only while they are near the viewport.

## Reduced motion

Parallax is the first thing to remove. Every layer sits at `translate3d(0,0,0)`, scale `1`, opacity `1`. The page keeps its composition; only the drift goes.

## Do not

- Do not parallax text. Moving body copy is unreadable.
- Do not parallax on mobile with large offsets. The URL bar resizing changes the viewport height mid-scroll and the effect jitters. Cap it at `50%` of the desktop value, or drop it below 768px.
- Do not run a scroll listener per parallax element. One loop, many elements.
