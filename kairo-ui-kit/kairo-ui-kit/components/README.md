# Components

One file per element. Each one gives what it is, its anatomy in order, its measurements, its states and how it behaves. Build them in the order below: the early ones are the frame everything else sits in.

| File | Element | Build it when |
| --- | --- | --- |
| `01-split-navigation.md` | Top bar with navigation left, wordmark centre, action right, plus the two-stage mega panel | First. It frames every page |
| `02-hero-fullbleed.md` | Full-viewport opening section with a media slot, scrim and bottom-anchored headline | Home and landing pages |
| `03-display-headline.md` | Oversized statement block with an indented second line and a scroll-drawn rule | Once per page, usually mid-home |
| `04-trip-card.md` | The repeating trip unit with media, badge, location tag and metadata row | Any listing, related row or carousel |
| `05-listing-grid-filter-bar.md` | Filter rail, toolbar and results grid | The trips listing page |
| `06-trip-detail-layout.md` | Hero, sticky section nav, two-column body, sticky summary panel | Every trip page |
| `07-stat-row-counter.md` | The band of counting numbers | Home, and the about page |
| `08-enquiry-form.md` | The single-step enquiry | Contact, footer band, trip pages |
| `09-enquiry-wizard.md` | The two-stage enquiry | The plan-your-trip page |
| `10-footer.md` | Newsletter, brand, link columns, legal, mobile CTA bar | Every page |
| `11-buttons.md` | The five button types and their states | Before you build any of the above |
| `12-form-fields.md` | Every input, select, textarea, checkbox, pill and date control | Before you build either enquiry form |
| `13-header-scroll-behaviour.md` | The header's transparent, solid, hidden and revealed states | When you wire the navigation |

## Shared conventions

- Every measurement in a component file is a token or a direct reading from it. If a value is missing, add the token to `tokens/` rather than typing a number.
- Every interactive element has five states documented: rest, hover, active, focus visible, disabled. Build all five even where a design mock only shows one.
- Every component names its own reduced-motion behaviour. If it says nothing, it has no animation.
- Media slots are named by role and aspect ratio. Keep the ratio; the layout depends on it.

## A page, assembled

A typical trip page is: `01` navigation, `02` hero, `06` detail body with its sticky summary, `04` related cards, `08` enquiry, `10` footer. A typical listing is: `01`, a compact title block, `05` filter and grid, `10`. A home page is: `01`, `02` hero, `03` statement, `07` stats, `04` in a horizontal row, `08` enquiry, `10`. `patterns/` has the full ordered lists.
