# Patterns

The three page-level structures, as ordered section lists. Each entry says what the section is for, what it is built from, and how it behaves. Lay a page out from these lists rather than inventing an order: the rhythm of alternating dark and light bands, and the placement of the one oversized statement, is what makes the reference pages feel composed.

| File | Page | Sections |
| --- | --- | --- |
| `home.md` | Home | 11, in order, with the optional ones marked |
| `listing.md` | Trips listing (all trips, or one destination) | 7 |
| `detail.md` | Single trip | 11 |

## The rhythm all three share

1. **Open dark.** The first thing is a full-bleed media section with white type. It sets the tone before any navigation happens.
2. **Follow with light.** The next band is off-white with ink type, so the transition reads as a release.
3. **One loud moment.** A single oversized statement block per page, never two.
4. **Alternate.** Dark band, light band, dark band. Never three light sections in a row without a full-bleed media or a coloured band to break them.
5. **Close with an action.** The last band before the footer is always an invitation: an enquiry form, a wizard teaser, or a single display line with one button.
6. **Then the footer.** Dark green, address and phone visible.

## Section spacing

Every section carries `padding-block: var(--kairo-section-y)`, which is `64px` on a phone and `128px` on a desktop. Full-bleed media sections carry none: the media is the padding. A section that follows a full-bleed section gets `padding-top` only if it needs air, and that is the one place to break the rule.
