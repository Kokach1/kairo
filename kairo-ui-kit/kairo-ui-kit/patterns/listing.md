# Listing page

All trips, or all trips in one destination. Seven sections.

## 1. Header

Solid from the first pixel. This page has no hero, so the header never goes transparent. Set `data-hero="false"` on the layout (see `components/13-header-scroll-behaviour.md`).

## 2. Title block

Compact, `padding-top: calc(var(--kairo-header-height) + var(--kairo-space-8))`.
Eyebrow (region or "All trips"), `--kairo-text-display-l` title, one paragraph at `--kairo-text-body` and `34em`, then a hairline and a row of quick facts: total trips, the price range across the set, and the range of durations. Those three numbers do the job of a sales paragraph.

No media here. A listing page opens with type, which makes it feel like a catalogue rather than another hero.

## 3. Filters and results

Component: `components/05-listing-grid-filter-bar.md`.
Two columns above 1200px: a `300px` sticky rail and the results. Below 1200px, a "Filters" button above the grid that opens a sheet.

Toolbar: result count on the left, sort on the right. Sort options: recommended, price low to high, price high to low, duration, newest.

Grid: three columns above 1200px, two above 768px, one below. `24px` gap. Cards in the portrait ratio.

Motion: cards reveal in batches with a `100ms` stagger, and only newly inserted cards animate when a filter changes.

## 4. Pagination or load more

Twelve to twenty-four trips per page. If the total is under about forty, load more. Above that, numbered pagination with `44px` targets, because a long listing needs a shareable position.

Load more keeps the scroll position and appends. Pagination scrolls to the top of the grid on change, offset by the header.

## 5. Cross-sell band

One line of copy and three ways to browse differently: by style, by month, by budget. Each is a text link in a column, not a card. It catches the visitor who has scrolled the whole grid and found nothing.

## 6. Enquiry band

Inverted green, `padding-block: var(--kairo-section-y-tight)`.
One display line at `--kairo-text-h2`, one sentence, one primary button into the wizard. Not the full form: the listing is a browsing page, and a form here interrupts.

## 7. Footer

Component: `components/10-footer.md`.

---

## States the page must handle

| State | What the visitor sees |
| --- | --- |
| No results | Empty block where the grid was: one line, a "Clear all filters" button, and three suggested trips from the broadest facet |
| One result | Grid stays a grid. A single card stretched across three columns looks broken |
| Filter applied | Count updates in the toolbar and in the filter button, results reflow in place, scroll does not move |
| Sort changed | Grid reorders without a fade. Sorting is not loading |
| Slow network | Six skeleton cards at the card's exact dimensions, so nothing shifts when the data lands |
| Deep link with filters | Filters read from the URL on mount, the matching chips are active, and the count matches |

## Mobile

Title block at `--kairo-text-display-l` still, but the quick facts wrap to two lines. Filters in a bottom sheet with a sticky "Show 24 trips" button at the bottom of the sheet. Grid single column, `16px` gap. Sort as a native select, not a custom popover.
