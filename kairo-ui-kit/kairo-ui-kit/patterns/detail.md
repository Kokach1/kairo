# Trip detail page

Eleven sections. This is the page that has to sell, so it is the longest and the most ordered.

## 1. Header

Transparent over the hero, solid after `40px`. Component `13-header-scroll-behaviour.md`.

## 2. Hero

Component: `components/02-hero-fullbleed.md`.
`min-height: 100svh`. Media `16:9` cover. A back link at the top-left, under the header, at `14px` with a left arrow.
Bottom-left block: eyebrow (region, dot, duration), the trip name at `--kairo-text-display-l` capped at `18ch`, and a one-line lead.

## 3. Sticky section nav

`52px` tall, white, hairline bottom, sits directly under the header. Four to six anchor links, active one underlined in `--kairo-green-600`. Appears only after the hero has left the viewport.
Sections carry `scroll-margin-top: calc(var(--kairo-header-height) + 52px + 16px)` so anchors land correctly.

## 4. Overview and quick facts

Two-column body starts here (see `components/06-trip-detail-layout.md`).
Left: `--kairo-text-body-lg` standfirst, then body copy in two columns at `48% / 48%`.
Right: the sticky summary panel, `360px`.

Under the copy, a quick facts grid of four: duration, group size, difficulty, departures. Label `13px` uppercase muted, value `16px` weight 600.

## 5. Itinerary

One row per day. `72px` left column with the day number, a `1px` vertical hairline running the length of the list, and the right column with a `20px` day title, a paragraph, and an optional list of what happens that day.
Days collapse below 768px, first two open.
This is the section visitors read most. Do not compress it into a carousel.

## 6. What's included

Two columns: included with check icons, not included with minus icons. `16px / 1.7`. If the list runs past eight items, split into two sub-groups rather than one long column.

## 7. Gallery

A full-bleed band. Either a grid of six at `4:5` and `3:2` mixed, or a pinned horizontal rail (`motion/05-pinned-sections.md`) with a `1.8x` travel factor.
On mobile, a snap rail, never a pin.

## 8. Questions

Accordion, `1px` hairline between rows, one open at a time, `300ms` height transition. Five to eight questions, the ones a real visitor asks: deposits, flights, visas, single supplement, children, cancellation.

## 9. Related trips

Three landscape cards (`components/04-trip-card.md`) in a row, `24px` gap. Heading: "If this one is full" or "Similar trips", not "You may also like".

## 10. Closing band

Inverted green-900. One display line at `--kairo-text-display-l`, one sentence, one primary button "Enquire about this trip" that opens the enquiry form as a modal or scrolls to the summary panel on mobile.

## 11. Footer

Component `components/10-footer.md`.

---

## The summary panel, in detail

This is the only element that follows the reader, so it is specified separately in `components/06-trip-detail-layout.md`. In short: price at `--kairo-text-h2`, price basis line, hairline, three quick facts, primary button, secondary text link. Sticky at `header + 24px` inside its grid column, so it stops naturally at the end of the body.

Below 1024px it becomes a fixed bottom bar, `72px` tall, price left, button right, with `padding-bottom: 88px` on the page.

## States

| State | Behaviour |
| --- | --- |
| Hero in view | Section nav hidden, header transparent, summary panel scrolled with the page |
| Hero passed | Section nav fades in over `250ms`, header solid |
| Anchor clicked | Smooth scroll with the offset, active link updates on scroll |
| Accordion | One open, `300ms`, chevron rotates `180deg` |
| Sold out | Summary shows "Dates on request", button becomes "Join the waiting list", closing band copy changes to match |
| Reduced motion | No smooth scroll, accordion instant, gallery unpinned |

## What to get right before anything else

1. The price and the enquiry button visible at every scroll position on desktop and mobile.
2. The itinerary readable without interaction on desktop.
3. The hero image not cropping the subject: check `object-position` against the actual asset.
