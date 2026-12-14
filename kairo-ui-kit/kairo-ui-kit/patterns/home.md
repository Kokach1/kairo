# Home page

Eleven sections. The first four are fixed. The middle four can be reordered or dropped to suit the client's content. The last three are fixed again.

## 1. Header

Component: `components/01-split-navigation.md`, `13-header-scroll-behaviour.md`.
Transparent over the hero, white type and white wordmark. Becomes solid white after `40px` of scroll.

## 2. Hero

Component: `components/02-hero-fullbleed.md`.
`min-height: 100svh`. One media slot, `16:9` minimum, `object-position: center 40%`. Scrim. Eyebrow, display line at `clamp(3rem, 8vw, 7rem)` capped at `12ch`, lead at `28rem`, scroll cue bottom-left.

Motion: media settles from `scale(1.04)` over `1200ms`; headline words rise with a `100ms` stagger.

Mobile: the same section, the display line drops to `clamp(2.25rem, 9vw, 3rem)` and the lead hides below 480px so the headline owns the frame.

## 3. Statement block

Component: `components/03-display-headline.md`.
Off-white background, ink type. Eyebrow, two-line display statement with the second line indented `7.5vw`, a `2px` rule that draws as the section scrolls, and one paragraph at `30em` to the right or below.

This is the one oversized moment on the page. Nothing else on the home page competes with it.

## 4. Stat band

Component: `components/07-stat-row-counter.md`, `motion/06-counting-numbers.md`.
Inverted green-800, four counters, hairline dividers. Each cell: number, uppercase label, one supporting line. Counts once at `30%` in view, `1500ms` each, `300ms` apart.

Mobile: two columns, then one below 480px. The band keeps its padding; it does not collapse.

## 5. Destinations

Component: `components/04-trip-card.md` in its landscape variant, or a two-up editorial card.
Heading row: eyebrow and `--kairo-text-h2` title on the left, a "View all" text link on the right.
Three to six destination cards. Above 1024px, a two-column editorial grid with alternating tall and short cards, so the row is not a uniform strip. Below 1024px, a horizontal snap rail.

Each card: media `4:5` or `3:2`, destination name as the eyebrow, one line of copy, and a small "Explore" arrow. These are destinations, not trips, so no price appears.

## 6. Featured trips

Component: `components/04-trip-card.md`, portrait.
Three cards in a row, `24px` gap, with the full metadata row: duration, group size, price from.
Heading: eyebrow, `--kairo-text-h2`, and a text link to the listing.

Motion: cards stagger in at `100ms` apart, once.

## 7. Ways to travel

A four-up grid of icon, short title, one line. Icons at `28px`, `--kairo-green-600`. No card borders: a `1px` hairline separates the columns, and the block sits on `--kairo-green-050`.
This is the section that answers "what kind of trip", which is the second question a visitor has after "where".

## 8. Editorial split

Component: `components/03-display-headline.md` for the copy side, plus a media slot at `4:5` with the curtain reveal from `motion/04-clip-path-reveals.md`.
Two columns at `52% / 44%`, `64px` gap. Copy on the left: eyebrow, `--kairo-text-h2`, one paragraph, a text link. Media on the right, `4:5`, revealed by a centre curtain at `900ms` when `40%` in view.
Alternate the sides on the next instance if the page has two.

## 9. Testimonial band

One large quote at `--kairo-text-h2` weight 200, `max-width: 24ch`, quotation marks removed, attribution below at `13px` uppercase with a `1px` rule above it.
Optionally three quotes in a row on desktop, one visible at a time with dots on mobile. Keep it to one slide of real text rather than a carousel nobody drives.

## 10. Journal

Three article cards: media `3:2`, a category eyebrow, a `20px` title, a date. Same grid as the trips row but with less metadata. Links to the insights index.

## 11. Closing invitation

Inverted green-900 band, `padding-block: var(--kairo-section-y)`.
Left: eyebrow, one display line at `--kairo-text-display-l`, one line of copy.
Right: either the single-step enquiry form (`components/08-enquiry-form.md`) at `480px` wide, or a single primary button into the wizard.

## 12. Footer

Component: `components/10-footer.md`. Mobile fixed CTA bar appears after the hero leaves the view.

---

## What to drop first if the client wants a shorter page

In order: the journal, then the testimonial band, then "ways to travel". Never drop the statement block or the stat band: they are the two places the page shows its character.

## Mobile order

The order does not change on mobile. Only the layouts do: grids become single columns, the destinations grid becomes a snap rail, and the editorial split stacks with the media first.
