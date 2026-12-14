# Footer

**What it is.** The closing block: newsletter, brand, three columns of links, legal line, on a dark green ground. It carries the address and the phone number, which on a travel site are trust signals, not boilerplate.

## Anatomy

1. **Footer.** Background `--kairo-green-900`, text white, `padding-block: var(--kairo-section-y-tight)`.
2. **Newsletter row.** Two columns: a heading in the display face at `--kairo-text-h2` weight 200 on the left, and on the right an inline form: a transparent input with a `1px` white-20 bottom border, placeholder "Your email", and a `44px` circular submit button with an arrow icon. Submitting swaps the row for a one-line confirmation.
3. **Hairline.** `1px` `rgba(255,255,255,0.14)` across the full width, `48px` below the newsletter row.
4. **Main row.** Four columns at desktop: brand block (`1.4fr`), Destinations (`1fr`), Company (`1fr`), Contact (`1fr`).
   - **Brand block.** Wordmark, `max-width: 180px`, then two lines of description at `15px / 1.6` in `rgba(255,255,255,0.72)`.
   - **Link columns.** A column heading at `12px` uppercase `+0.14em` in `rgba(255,255,255,0.55)`, then links at `15px / 2` in white at 90%.
   - **Contact column.** Phone as a `tel:` link, email as a `mailto:` link, physical address as three lines, and the opening hours.
5. **Social row.** Four `40px` circular icon buttons with a `1px` white-20 border, `12px` gap.
6. **Legal row.** `1px` hairline above, then one line at `13px` in `rgba(255,255,255,0.55)`: copyright, registration or licence number if the agency has one, and three text links (Privacy, Terms, Cookies).
7. **Mobile CTA bar.** Below 768px, a fixed full-width bar `56px` tall at the bottom with one primary button, visible only after the hero has scrolled away.

## Measurements

| Property | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Padding block | `var(--kairo-section-y-tight)` | same | `40px 20px` |
| Main row columns | `1.4fr 1fr 1fr 1fr` | `1fr 1fr` | 1 |
| Column gap | `48px` | `32px` | `28px` |
| Link size | `15px`, line height `2` | `15px` | `15px` |
| Column heading | `12px / 0.14em uppercase` | same | same |
| Newsletter input height | `48px` | `48px` | `44px` |
| Social button | `40px` circle | `40px` | `36px` |
| Legal text | `13px` | `13px` | `12px` |
| Mobile CTA bar | n/a | n/a | `56px` fixed |

## States

| State | Behaviour |
| --- | --- |
| Link rest | White at 90% |
| Link hover | White at 100%, 1px underline grows from the left over `300ms` |
| Link focus | 2px white ring, offset `2px` |
| Newsletter focused | Bottom border becomes white, no other change |
| Newsletter submitted | Row cross-fades to a single confirmation line over `200ms` |
| Newsletter invalid | One line under the field, `13px`, in a light red that clears 4.5:1 on green-900 |

## Behaviour

- The footer is not sticky and has no parallax. It is the calm end of the page.
- The newsletter form submits without a page reload and never navigates away from the footer.
- The mobile CTA bar appears once the hero is out of view and hides when the footer is in view, so it never covers the footer's own links. Toggle a class from an IntersectionObserver on the hero and on the footer.
- The address is real text, not a map embed. If the client wants a map, it goes above the footer as its own section, not inside it.

## Do not

- Do not put the footer on green-800 with white text and then use green-600 links. Green on green fails contrast and looks like a mistake. Use white at 90% for links.
- Do not make the newsletter the only reason the footer exists. Address, phone and hours come first for a travel agency.
- Do not hide the legal line on mobile. It is the part that protects the client.
