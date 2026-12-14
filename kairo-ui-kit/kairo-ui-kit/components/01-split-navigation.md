# Split navigation

**What it is.** A top bar cut into three zones: navigation on the left, the wordmark dead centre, and the enquiry action on the right. The eye lands on the brand first because it sits on the page's centre line, and the two halves stay balanced however many links each side holds. All three reference sites use this split, two of them with the logo centred and links distributed around it.

## Anatomy

1. **Left zone.** Up to four top-level links, each with an optional chevron if it opens a panel. First link is the destinations entry point, because that is what a travel visitor came for.
2. **Centre zone.** The wordmark, text or SVG, 22px tall on desktop, 18px on mobile. It is a link to `/`.
3. **Right zone.** A quiet secondary link (phone number or "Talk to us") plus one primary button, "Plan your trip". Nothing else. Search and favourites, if the site has them, are 24px icon buttons between the secondary link and the button.
4. **Mega panel.** A full-width white panel that drops from under the bar, holding columns of links and one featured link block. Optional per top-level item.
5. **Mobile bar.** Hamburger left, wordmark centre, primary button right. The button collapses to an icon at 380px and below.

## Measurements

| Property | Desktop (1200px and up) | Tablet (768 to 1199) | Mobile (below 768) |
| --- | --- | --- | --- |
| Bar height | `72px` | `64px` | `60px` |
| Horizontal padding | `var(--kairo-gutter)` | same | same |
| Zone widths | `flex: 1` left and right, logo auto | same | same |
| Nav link size | `15px / 1 / 500` | `15px` | drawer only |
| Gap between nav links | `32px` | `24px` | n/a |
| Logo height | `22px` | `20px` | `18px` |
| Primary button | height `44px`, padding `0 20px` | `40px` | `40px`, icon only |
| Mega panel max width | `var(--kairo-max-width-wide)` centred | full width | replaced by drawer |

## States

| State | Bar | Link | Panel |
| --- | --- | --- | --- |
| Rest, at top of a hero | Transparent, white text and white logo | White, 100% | closed |
| Rest, scrolled | White background, `--kairo-line` bottom hairline, ink text, green logo | Ink, 100% | closed |
| Link hovered | unchanged | Ink at 100% with a 1px underline that grows from the left over `300ms` | closed |
| Link current page | unchanged | 40% opacity, not clickable | closed |
| Panel open | Bar stays, panel sits under it, page behind gets a `rgba(10,36,24,0.45)` backdrop | Open link stays 100% while its siblings dim to 40% | visible |
| Keyboard focus | unchanged | 2px ring, `--kairo-focus-on-light` or white on a hero | focus moves into the panel |
| Mobile drawer open | Bar pinned, body scroll locked | Full-screen panel, links at `24px` | n/a |

## Behaviour

- The bar is `position: fixed`, `z-index: var(--kairo-z-header)`. Its background and text colour are driven by scroll, described in `13-header-scroll-behaviour.md`.
- Hovering a top-level link with a panel opens it after no delay on desktop. Moving the pointer into the panel keeps it open. Moving away closes it after `150ms`, so a diagonal mouse path does not flicker it shut.
- Only one panel is open at a time. Opening a second one closes the first without a fade, so the swap reads as one panel changing content.
- `Escape` closes the panel and returns focus to the trigger. Clicking the backdrop does the same.
- Inside the panel, the left column lists destinations. Hovering a destination expands a second column beside it, from `width: 0` to `width: 320px` with `24px` padding, over `320ms` `--kairo-ease-standard`. That second column holds the sub-links for the hovered destination. This two-stage reveal is the behaviour to reproduce: the panel does not show everything at once.
- Tab order inside the panel goes left column top to bottom, then the expanded column, then the featured block.
- On mobile the drawer covers the viewport, slides in from the left over `300ms`, and the wordmark stays visible. The primary button becomes a full-width button at the bottom of the drawer.

## Implementation notes

- Three-part flex, `justify-content: space-between`, with `flex: 1` on the outer zones so the logo stays optically centred even if the link counts differ.
- The panel is a child of the bar, absolutely positioned at `top: 100%`, width `100vw`, `left: 0`, so it aligns to the viewport and not the bar's container.
- Animate the panel with `opacity` and `transform: translateY(-8px)` to `0` over `300ms`. Do not animate `height`: it forces layout on every frame.
- Keep the panel in the DOM and toggle a class. Mounting on hover adds a frame of jank.
- On route change, close the panel and restore body scroll in the same effect that runs the scroll reset.

## Do not

- Do not centre the logo with `position: absolute; left: 50%` unless the bar's padding is symmetric. Use the three-flex layout and let it centre itself.
- Do not put more than four links on the left. The split only reads as balanced while both sides are short.
- Do not give the bar a shadow at rest. A single 1px hairline is the whole elevation.
