# Palette

Green and white, built as a full ramp rather than two colours. The deep green carries the brand, the mid greens carry interaction, the greens at 100 and 050 carry surface, and near-black ink carries text. White and off-white are the page.

Every value below exists as a CSS custom property in `tokens/colors.css` and as a Tailwind colour in `tokens/tailwind.config.js`.

## The colours

| Token | Hex | Role | Where it is used |
| --- | --- | --- | --- |
| `--kairo-green-900` | `#0A2418` | Deepest green | Hero overlay base, image scrims, the darkest band on a page |
| `--kairo-green-800` | `#0F3A28` | Primary | Primary button fill, footer background, quote and stat bands, the underline on an active nav item |
| `--kairo-green-700` | `#16553A` | Primary hover and pressed | Hover fill of a primary button, pressed state, the second tone in a two-tone stat band |
| `--kairo-green-600` | `#1E6B49` | Accent | Links, eyebrows, the small caps label above a heading, icon strokes, focus ring on light surfaces |
| `--kairo-green-500` | `#2E8B62` | Bright accent | Non-text only: icon fills, chart bars, the dot on a timeline, hover borders, decorative rules |
| `--kairo-green-100` | `#E4EDE4` | Surface tint | Card background on an off-white page, table stripes, disabled field fill, tag background |
| `--kairo-green-050` | `#F1F5EF` | Page surface | The default page background, alternating section bands |
| `--kairo-ink` | `#121815` | Text | Body text, headings, form values. A green-black, not pure black |
| `--kairo-ink-muted` | `#57665C` | Secondary text | Captions, metadata rows, form hints, footer small print |
| `--kairo-line` | `#D6DED3` | Hairline | Field borders, card borders, table rules, dividers |
| `--kairo-white` | `#FFFFFF` | White | Cards on a tinted page, form fields, the header when scrolled |
| `--kairo-offwhite` | `#FAFBF6` | Off-white | Alternative page background, the inside of a full-bleed section that sits on white |

## Contrast, measured

WCAG 2.2 AA needs **4.5:1** for normal text, **3:1** for large text (24px, or 18.66px bold) and **3:1** for interface boundaries and icons. AAA needs 7:1.

Ratios below are computed from the hex values in the table, using the standard relative luminance formula.

### Text on green

| Foreground | Background | Ratio | Verdict |
| --- | --- | --- | --- |
| `--kairo-white` | `--kairo-green-900` | **16.43:1** | AAA, any size |
| `--kairo-white` | `--kairo-green-800` | **12.68:1** | AAA, any size. The main button and footer pairing |
| `--kairo-white` | `--kairo-green-700` | **8.77:1** | AAA, any size. Hover of the primary button |
| `--kairo-white` | `--kairo-green-600` | **6.45:1** | AA at any size. Accent panels and tags |
| `--kairo-white` | `--kairo-green-500` | **4.21:1** | AA for large text only (24px+, or 18.66px bold+). Never body copy |
| `--kairo-ink` | `--kairo-green-500` | **4.27:1** | AA for large text only |

### Text on white and off-white

| Foreground | Background | Ratio | Verdict |
| --- | --- | --- | --- |
| `--kairo-ink` | `--kairo-white` | **17.99:1** | AAA, any size. The default body pairing |
| `--kairo-ink` | `--kairo-offwhite` | **17.30:1** | AAA |
| `--kairo-ink` | `--kairo-green-050` | **16.32:1** | AAA. The default page pairing |
| `--kairo-ink` | `--kairo-green-100` | **15.02:1** | AAA |
| `--kairo-ink-muted` | `--kairo-white` | **6.07:1** | AA at any size. Captions and metadata |
| `--kairo-ink-muted` | `--kairo-green-050` | **5.50:1** | AA at any size |
| `--kairo-green-800` | `--kairo-white` | **12.68:1** | AAA. A green heading on white |
| `--kairo-green-700` | `--kairo-white` | **8.77:1** | AAA. A green link on white |
| `--kairo-green-600` | `--kairo-white` | **6.45:1** | AA at any size. The accent for links and eyebrows |
| `--kairo-green-600` | `--kairo-green-050` | **5.85:1** | AA at any size |
| `--kairo-green-700` | `--kairo-green-100` | **7.32:1** | AAA. Green text inside a tinted card |
| `--kairo-green-500` | `--kairo-white` | **4.21:1** | Not for body copy. Icons and 3:1 boundaries only |

## Rules that keep the palette honest

1. **Green-500 never carries body text.** It is the bright accent for icons, rules, chart marks and borders. Anything a person reads at 16px is green-600 or darker.
2. **One primary fill per screen.** Primary buttons use green-800. A second filled green button on the same screen drops to an outline button (see `components/11-buttons.md`).
3. **Text on a media slot is always white**, over a scrim that reaches green-900 at its darkest point. The scrim is specified in `components/02-hero-fullbleed.md`.
4. **Never place ink on green-600 or darker.** Use white there. The pairing that fails is dark text on mid green.
5. **Focus is green-600 on light surfaces and white on green surfaces**, at a 2px outline with a 2px offset, so it clears 3:1 against both.
6. **Do not tint the whites green.** `--kairo-offwhite` is warm-neutral, not mint. A green-tinted white plus a green surface turns muddy.

## Dark bands

Sections that invert (hero, stats band, footer, call to action) use `--kairo-green-800` or `--kairo-green-900` as the background, `--kairo-white` for headings, and `rgba(255,255,255,0.72)` for body copy. That body value measures 7.36:1 on green-800 and 9.03:1 on green-900, so it stays AA while sitting a step back from the heading.
