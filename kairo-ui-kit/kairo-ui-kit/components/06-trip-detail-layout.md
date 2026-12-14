# Trip detail layout

**What it is.** The page a trip is sold on: a full-height hero with the trip name, a sticky section nav, a long body of overview, day-by-day itinerary, inclusions and questions, and a summary panel that follows the reader down the page with the price and the enquiry action.

## Anatomy, in order

1. **Hero.** `min-height: 100svh`, media slot `16:9` cover, scrim. Trip name at the bottom-left in `--kairo-text-display-l`, an eyebrow above it (region, then duration), and a lead of one line under it. Back link top-left, under the header.
2. **Sticky section nav.** Appears once the hero is out of view. A single row of anchor links (Overview, Itinerary, What's included, Questions) with the active one underlined. Height `52px`, white background, hairline bottom.
3. **Body grid.** Two columns above 1024px: main `minmax(0, 1fr)` and a summary rail `360px`, gap `64px`. Below 1024px the summary becomes a fixed bottom bar.
4. **Overview block.** `--kairo-text-body-lg` lead, then two columns of body copy at `48% / 48%`, then a row of quick facts: duration, group size, difficulty, departure months. Quick facts are a 4 column grid of label plus value, `13px` label in `--kairo-text-muted`, `16px` value at weight 600.
5. **Itinerary.** One row per day: a `72px` left column holding the day number in `--kairo-green-600` at `13px` uppercase, a vertical hairline running through the whole list, and the right column with a `20px` day title, a short paragraph, and an optional detail list. Days collapse on mobile; the first two are open.
6. **What's included.** Two columns: "Included" with a check icon per line, "Not included" with a minus icon per line. Both lists at `16px / 1.7`.
7. **Questions.** An accordion, `1px` hairline between items, `20px` question at weight 600, chevron that rotates `180deg`, answer at `16px / 1.7` in `--kairo-text-muted`. One open at a time.
8. **Related trips.** A horizontal row of three landscape cards (`04-trip-card.md`), with a heading above.
9. **Closing band.** Inverted green section, one display line, one button, `--kairo-section-y` padding.

## Measurements

| Property | Value |
| --- | --- |
| Hero height | `min-height: 100svh` |
| Hero title size | `clamp(2.5rem, 5vw, 4.5rem)` |
| Section nav height | `52px`, `top: var(--kairo-header-height)` |
| Summary rail width | `360px` |
| Summary rail sticky offset | `header + 24px` |
| Body column gap | `64px` desktop, `40px` tablet |
| Itinerary day number column | `72px` |
| Itinerary hairline | `1px`, `--kairo-line`, at `72px` from the left |
| Quick facts grid | 4 columns desktop, 2 tablet, 2 mobile |
| Accordion row padding | `20px 0` |

## The summary panel

- Background `--kairo-surface`, `1px` border `--kairo-line`, radius `12px`, padding `28px`, `--kairo-shadow-sm`.
- Contents in order: "from" label at `12px` uppercase, price at `--kairo-text-h2` weight 600, one line of price basis ("per person, 7 nights"), a hairline, three quick facts (duration, group, departure), a primary button "Enquire about this trip", and a secondary text link "Download the itinerary".
- Sticky: `position: sticky; top: calc(header + 24px)` inside the grid column, with `align-self: start`. It stops being sticky when the body grid ends, which is the correct behaviour and needs no script.
- Below 1024px it becomes `position: fixed; bottom: 0` with the price on the left and the button on the right, `72px` tall, white with a top hairline, and the page gets `padding-bottom: 88px` so the last section is not covered.

## States

| State | Behaviour |
| --- | --- |
| Hero in view | Section nav hidden, header transparent |
| Hero passed | Section nav slides down `12px` and fades in over `250ms`, header turns solid |
| Anchor clicked | Smooth scroll to the section, offset by `header + section nav`, active link updates on scroll |
| Accordion open | Answer height animates over `300ms` `--kairo-ease-standard`, chevron rotates, only one open |
| Reduced motion | Anchor jumps without smooth scroll, accordion opens instantly |
| Sold out | Summary price replaced by "Dates on request", button becomes "Join the waiting list" |

## Behaviour

- The section nav and the header never overlap. The nav's `top` equals the header height, and both read `--kairo-header-height`.
- Active section is computed with an IntersectionObserver per section at `rootMargin: -40% 0px -55% 0px`, so the active link changes when the section is roughly centred.
- Scroll offset for anchors is set with `scroll-margin-top: calc(header + 52px + 16px)` on each section. No JavaScript scroll maths.
- The itinerary list is real content, not a carousel. It is the part of the page a visitor reads most.

## Do not

- Do not put the enquiry form inline in the body. It belongs in the summary panel's action or a modal.
- Do not make the summary panel a second scroll container with its own scrollbar.
- Do not hide the price on mobile. The fixed bottom bar exists to keep it visible.
