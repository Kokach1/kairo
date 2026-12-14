# Typography

The type on the reference set is the part the client named specifically, so this file explains what makes it work before it gives you the substitute.

## What makes the reference display face work

The reference runs one variable grotesque across the whole page. It is called **Mozilla Headline**, and it is a free face, but it is not on Google Fonts, so it cannot be pulled from the CDN the build already uses. Four things carry its character, and all four are reproducible with a different family:

1. **A very large scale jump.** The home headline is set at **7rem (112px)**. The next level down is **3rem (48px)**. Body is **1.4rem (22px)**. That is a 2.3x jump from display to section heading and a 2.2x jump again to body. Most sites use 1.5x steps. The reference uses size alone to do the work a colour or a box would otherwise do.
2. **The weight flips between levels.** The 112px headline is set at **weight 800**. The 48px section heading is set at **weight 200**, the same family at the opposite end of its range. The eye reads the headline as mass and the section heading as air, even though both are the same face. Nothing else in the hierarchy changes.
3. **Tracking is pulled tight as size goes up.** The display line carries **-0.2rem** of tracking, which at 112px is about **-0.028em**. Body copy sits at 0. The small uppercase labels go the other way, **+2px (about +0.14em)**, so the tiny type reads as a label rather than shrinking into the page.
4. **A condensed companion for the reading voice.** Body and captions are **Roboto Condensed** at 1.4rem, not the display face. The narrow text face lets long paragraphs run at a large size without the line getting long, which is what makes the page feel editorial rather than corporate.

The rest of the hierarchy is small caps labels: an eyebrow at **0.7rem uppercase**, and a secondary eyebrow at **0.7rem / 1.2rem at weight 200**. Both are set in the display face, not the body face, so the small type still belongs to the headline family.

## Two free pairings that reproduce it

Both are on Google Fonts and both are variable, so one file per family covers every weight the scale needs.

### Option A, closest match: Archivo + Roboto Condensed

**Why this one:** Archivo is a grotesque with both a weight axis (100 to 900) and a width axis (62 to 125). That means one family can hold the 800 weight display line, the 200 weight section heading, and a slightly narrowed setting for the long headings, which is exactly the trick the reference pulls. Roboto Condensed as the body face is the same companion the reference uses, so the reading voice matches too.

- Display: `Archivo`, variable, weights **200, 400, 600, 800**, width axis default 100
- Text: `Roboto Condensed`, weights **300, 400, 700**
- Load: `https://fonts.googleapis.com/css2?family=Archivo:wght@200..800&family=Roboto+Condensed:wght@300;400;700&display=swap`

### Option B, more editorial: Bricolage Grotesque + Inter

**Why this one:** Bricolage Grotesque has a weight axis (200 to 800), a width axis (75 to 100) and an optical size axis, so it goes from a soft 200 section heading to a dense 800 display line without looking like two fonts. It has tighter apertures and more personality than Archivo, which reads warmer and less corporate, at the cost of being a little less neutral on very long headings. Inter as the text face is wider than Roboto Condensed, so the body size steps down slightly (see the scale table) to keep the same characters per line.

- Display: `Bricolage Grotesque`, variable, weights **200..800**
- Text: `Inter`, weights **400, 500, 600**
- Load: `https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wdth,wght@12..96,75..100,200..800&family=Inter:wght@400;500;600&display=swap`

Pick A unless the client wants the site to feel less neutral. Do not mix them: one display family and one text family, for the whole site.

## The scale

`1rem = 16px`. Fluid sizes use `clamp(min, preferred, max)` where the preferred value is a `vw` term so the type keeps its proportion as the window grows. Tracking is in `em` so it scales with the size.

| Role | Size | Line height | Weight | Tracking | Face | Used for |
| --- | --- | --- | --- | --- | --- | --- |
| Display XL | `clamp(3rem, 8vw, 7rem)` | `0.95` | 800 | `-0.03em` | Display | Home hero headline, one per page |
| Display L | `clamp(2.5rem, 5vw, 4.5rem)` | `1.0` | 800 | `-0.025em` | Display | Page title on listing and detail pages |
| Heading 2 | `clamp(1.75rem, 3vw, 3rem)` | `1.15` | 200 | `-0.02em` | Display | Section headings, the light counterweight to the display line |
| Heading 3 | `1.375rem` | `1.3` | 600 | `-0.01em` | Display | Card headings, block subheads |
| Heading 4 | `1.125rem` | `1.35` | 600 | `0` | Display | Small block headings, form group labels |
| Stat number | `clamp(3rem, 6vw, 5.5rem)` | `1.0` | 800 | `-0.03em` | Display | The counting numbers, tabular figures on |
| Lead | `1.375rem` | `1.55` | 300 | `-0.01em` | Text | The paragraph under a hero or page title |
| Body | `1.0625rem` (Option A) / `1rem` (Option B) | `1.65` | 400 | `0` | Text | All running copy |
| Body large | `1.25rem` | `1.6` | 400 | `0` | Text | Standfirst inside a detail page |
| Small | `0.9375rem` | `1.55` | 400 | `0` | Text | Card metadata, form hints |
| Caption | `0.8125rem` | `1.45` | 400 | `0.01em` | Text | Image captions, legal, footnotes |
| Eyebrow | `0.75rem` | `1` | 600 | `+0.14em`, uppercase | Display | The label above a heading |
| Button | `0.9375rem` | `1` | 600 | `+0.02em` | Display | Button and tab labels |
| Nav | `0.9375rem` | `1` | 500 | `0` | Text | Top navigation links |

The jump from Display XL (112px) to Heading 2 (48px) to Body (17px) is the reference's 2.3x and 2.8x rhythm, kept intact.

## Rules

1. **One display face, one text face.** The display face sets every heading, every eyebrow, every button label. The text face sets every paragraph, label and caption. Nothing crosses over.
2. **Weight 800 is for display sizes only.** Below 32px, the heaviest weight allowed is 600, otherwise the type clogs.
3. **Weight 200 is for 28px and above.** At small sizes the thin weight loses its counters.
4. **Never set a display line wider than 14 characters per line at Display XL, or 20 at Display L.** Both reference display lines are two or three words per line by design.
5. **Body measure caps at 68 characters** (`max-width: 34em` on the text face). The reference keeps long paragraphs inside a narrow column even when the section is full width.
6. **Numbers in a stat row use `font-variant-numeric: tabular-nums`** so the counting animation does not shift the line width as digits change.
7. **Do not letterspace body copy.** Only the eyebrow, the button and the nav get tracking, and the eyebrow is the only positive one at scale.
