# Trip card

**What it is.** The repeating unit of every listing and every related-trips row. A media slot with a fixed aspect ratio, an optional badge, and a small block of metadata: where, what, how long, from how much. The whole card is one link, so the pointer never has to find a button.

## Anatomy

1. **Card.** `position: relative`, `border-radius: var(--kairo-radius-md)`, `overflow: clip`, background `--kairo-surface`. Height is driven by the media ratio, not by a fixed height, so a row of cards never needs a min-height.
2. **Media slot.** Aspect ratio `4:5` (portrait, the listing default) or `3:2` (landscape, for a related-trips row). `object-fit: cover`. The image is inside an overflow-clipped box so the hover scale never bleeds.
3. **Badge.** Top-left, `12px` inset, `--kairo-radius-xs`, `12px / 600`, uppercase, `0.04em` tracking, white background, ink text. One per card at most, used for "Bestseller" or "New".
4. **Favourite control.** Top-right, `32px` circle, white background, ink icon. Optional. Sits above the link overlay so it stays clickable.
5. **Body.** `24px` padding, vertical stack with `8px` gaps.
6. **Location tag.** A `14px` pin icon plus a `13px` uppercase label in `--kairo-green-600`. This is the eyebrow that tells the visitor where the trip is.
7. **Title.** `--kairo-text-h3`, weight 600, two lines maximum with `-webkit-line-clamp: 2`.
8. **Metadata row.** One line, `13px`, `--kairo-text-muted`, separated by a `3px` dot. Order: duration, then group size, then price. The price is the only part set at weight 600 and in ink, so it is the last thing the eye lands on.
9. **Overlay.** A translucent green panel that covers the media on hover, holding a short "View trip" label and an arrow. Optional: only add it if the cards have no other affordance.

## Measurements

| Property | Portrait (listing) | Landscape (related row) |
| --- | --- | --- |
| Media aspect ratio | `4 / 5` | `3 / 2` |
| Card radius | `6px` | `6px` |
| Body padding | `24px` | `20px` |
| Gap between body rows | `8px` | `6px` |
| Title size | `1.375rem / 1.3 / 600` | `1.25rem / 1.3 / 600` |
| Metadata size | `13px / 1.45` | `13px / 1.45` |
| Badge inset | `12px` | `12px` |
| Grid gap between cards | `24px` desktop, `16px` mobile | `24px` |

## States

| State | Media | Title | Card |
| --- | --- | --- | --- |
| Rest | `scale(1)` | Ink, no underline | `1px` border `--kairo-line`, `--kairo-shadow-xs` |
| Hover (pointer) | `scale(1.05)` over `400ms` `--kairo-ease-out-quart` | Underline grows from left over `300ms` | Border to `--kairo-green-600`, shadow to `--kairo-shadow-md` |
| Focus visible | unchanged | 2px ring around the whole card, offset `2px` | same as hover |
| Pressed | `scale(1.02)` | unchanged | shadow back to `xs` |
| Saved | Favourite icon fills, `scale(0)` to `1` with a slight overshoot over `200ms` | unchanged | unchanged |
| Unavailable / sold out | Media at `60%` opacity, badge reads "Full" | Title at `60%` | `cursor: not-allowed`, no hover lift |

## Behaviour

- One link covers the card via an absolutely positioned anchor at `z-index: 10` spanning the whole card. The favourite button sits at `z-index: 20` so it wins the click.
- Keyboard: `Tab` reaches the card once, not the title and the image separately. The accessible name is the title plus the metadata line.
- The hover scale is `1.05` maximum. Anything more and the crop starts eating the subject.
- On touch, there is no hover state. The card must be fully legible at rest, which is why the metadata never hides behind a hover overlay.
- Cards enter with a stagger, `100ms` apart, once per row, as described in `motion/02-stagger.md`.

## Implementation notes

```jsx
<article className="group relative overflow-clip rounded-md border border-line bg-surface shadow-xs transition-shadow hover:shadow-md">
  <div className="relative aspect-[4/5] overflow-clip">
    {/* media slot, 4:5, object-cover */}
    <span className="absolute left-3 top-3 rounded-xs bg-white px-2 py-1 text-[12px] font-semibold uppercase tracking-[0.04em]">Bestseller</span>
  </div>
  <div className="flex flex-col gap-2 p-6">
    <p className="k-eyebrow flex items-center gap-1.5"><PinIcon /> Maldives</p>
    <h3 className="k-h3 line-clamp-2">{trip.title}</h3>
    <p className="text-[13px] text-ink-muted">
      {trip.nights} nights <span aria-hidden>·</span> {trip.group} <span aria-hidden>·</span>
      <span className="font-semibold text-ink">from {trip.price}</span>
    </p>
  </div>
  <a href={trip.href} className="absolute inset-0 z-10" aria-label={`${trip.title}, ${trip.nights} nights, from ${trip.price}`} />
</article>
```

## Do not

- Do not put a button inside the card body. The whole card is the link, and a nested button creates two targets for one action.
- Do not vary the media ratio inside one grid. Mixed ratios make the rows ragged and the page look unfinished.
- Do not hide the price behind hover. It is the second thing a visitor looks for.
