# Stagger

**What it is.** A group of items revealing one after another instead of all at once, with a fixed delay between them. It is the difference between a grid appearing and a grid arriving.

## Three staggers, three delays

| Context | Delay between items | Item duration | Easing | Notes |
| --- | --- | --- | --- | --- |
| Words in a headline | `200ms` | `1000ms` | `power3.out` | See `01-scroll-reveal.md` variant C |
| Cards in a grid | `100ms` to `150ms` | `1000ms` | `--kairo-ease-out-expo` | Cap at `150ms`; longer and the last card arrives after the visitor has scrolled past |
| Counters in a stat row | `300ms` | `1500ms` | `easeOutQuad` | See `06-counting-numbers.md` |

## The card stagger, precisely

| Property | Value |
| --- | --- |
| Start | `opacity: 0`, `scale: 0.7`, plus a positional offset |
| Offset | Alternate by index: `x = -30px` on even items, `+30px` on odd; `y = -30px` when the index is a multiple of three, `+30px` otherwise |
| End | `opacity: 1`, `scale: 1`, `x: 0`, `y: 0` |
| Duration | `1000ms` |
| Easing | `--kairo-ease-out-expo` |
| Stagger | `100ms` |
| Trigger | `IntersectionObserver` at `threshold: 0.2`, `rootMargin: "0px 0px -8% 0px"`, one observer per item |
| Fires | Once per item |

The alternating offsets are the detail that makes it feel hand-placed: items do not all come from below, they converge from slightly different directions. Keep the offsets small. At `30px` it reads as assembly; at `100px` it reads as a slideshow.

## Batching

When a row scrolls into view, items can enter at slightly different moments. Collect them into a queue and flush once per animation frame, sorting by DOM order first, so the stagger follows the layout rather than the order the observer happened to fire.

```js
const queue = [];
let scheduled = false;

function enqueue(el) {
  if (el.dataset.shown === '1') return;
  el.dataset.shown = '1';
  queue.push(el);
  if (scheduled) return;
  scheduled = true;
  requestAnimationFrame(() => {
    const batch = queue.splice(0).sort((a, b) => indexOf(a) - indexOf(b));
    batch.forEach((node, i) => {
      node.animate(
        [{ opacity: 0, transform: 'translate3d(0,30px,0) scale(.7)' },
         { opacity: 1, transform: 'none' }],
        { duration: 1000, delay: i * 100, easing: 'cubic-bezier(0.16,1,0.3,1)', fill: 'both' }
      );
    });
    scheduled = false;
  });
}
```

## Behaviour

- After the animation, clear the inline transform so hover effects are not blocked.
- On a filter change, only the newly inserted cards stagger. Cards that were already visible stay put. Re-running the whole grid on every filter change makes the page feel like it reloaded.
- A row of more than eight items should not stagger all of them. Stagger the first six and reveal the rest at once, otherwise the last item arrives a second late.
- The stagger is per group. Two groups on screen at the same time each start their own sequence.

## Reduced motion

All items render at their final position and scale. No observer, no queue.

## Do not

- Do not stagger a long list (more than about eight) with `150ms` steps.
- Do not combine a card stagger with a card hover transform on the same element without clearing props, or the two transforms fight.
- Do not stagger items that are already in the viewport on load. The page should be complete when it opens.
