# Pre-ship checklist

Run this before the first deploy and before every later one. Every item is a pass or a fail, not a judgement call.

## Foundations

- [ ] `colors.css`, `typography.css`, `spacing.css` and `motion.css` are loaded at the app root, in that order.
- [ ] No hex value, raw pixel font size, raw duration or raw `cubic-bezier` exists outside `tokens/`. Search the source for `#` followed by six hex characters and for `ms` literals.
- [ ] Only one display family and one text family are loaded, and only the weights listed in `tokens/typography.md`.
- [ ] Fonts load with `display=swap`, and the page does not reflow more than once when they arrive.
- [ ] The body font size is at least `16px` on mobile, so iOS does not zoom on field focus.

## Contrast

- [ ] White on green-800 measures `12.68:1`. White on green-700 `8.77:1`. White on green-600 `6.45:1`. All pass AA at any size.
- [ ] Green-500 is never used for body text. It appears only as an icon, a rule, a chart mark or a border, where the requirement is `3:1`.
- [ ] Ink on white is `17.99:1` and ink on green-050 is `16.32:1`. Both pass AAA.
- [ ] Muted text (`--kairo-ink-muted`) is only used on white or green-050, where it measures `6.07:1` and `5.50:1`.
- [ ] No dark text sits on green-600 or darker. Check every button, tag and badge on a green fill.
- [ ] Text over a media slot always has a scrim, and the worst-case frame still passes `4.5:1`.
- [ ] Focus rings clear `3:1` against both the surface and the control: green-600 on light, white on dark.
- [ ] Disabled controls are still legible at `4.5:1` for the label, even though they are not interactive.

## Reduced motion

- [ ] With `prefers-reduced-motion: reduce` set, every reveal, stagger, parallax, clip, pin and counter is off.
- [ ] The stat numbers show their final value immediately, not zero.
- [ ] Pinned sections become normal scroll areas, not empty viewports.
- [ ] No element is left at `opacity: 0` or `visibility: hidden` when animation is skipped.
- [ ] Smooth scrolling is disabled (`scroll-behavior: auto`).
- [ ] Tested in the OS setting, not only by adding the media query in devtools.

## Mobile

- [ ] Every page is usable at `375px` wide with no horizontal scroll. Check with `document.documentElement.scrollWidth <= window.innerWidth`.
- [ ] Tap targets are at least `44px` in both directions, including icon buttons and the accordion chevrons.
- [ ] The fixed bottom CTA bar does not cover the footer's own links or the last form field.
- [ ] The header is `60px` tall and does not hide while a form is in progress.
- [ ] Hero sections use `100svh`, not `100vh`, and the content is not cropped by browser chrome.
- [ ] Horizontal rails snap, and the first card is flush with the gutter.
- [ ] Sticky elements (summary panel, filter rail, section nav) do not overlap on a short viewport.
- [ ] The itinerary and the filter sheet are scrollable with one thumb and lock body scroll while open.

## Keyboard and screen reader

- [ ] Every interactive element is reachable by `Tab` in visual order, with a visible focus ring.
- [ ] The mega panel opens on `Enter` or `Space`, closes on `Escape`, and returns focus to its trigger.
- [ ] The mobile drawer traps focus while open and restores it on close.
- [ ] The card grid is one `Tab` stop per card, not one per image and title.
- [ ] Icon-only buttons have `aria-label`.
- [ ] Form fields have real `<label>` elements. Errors are linked with `aria-describedby` and announced with `aria-live`.
- [ ] The wizard announces its stage change, and the heading receives focus when the stage swaps.
- [ ] Accordions use `aria-expanded` and `aria-controls`.
- [ ] The page has one `h1`, and headings do not skip levels.
- [ ] The counters expose the final value to assistive tech, not the ticking value.

## Motion

- [ ] Everything triggered by entering the viewport plays once and disconnects its observer.
- [ ] Nothing replays when scrolling back up.
- [ ] Only `transform` and `opacity` are animated. Search for `transition: height`, `transition: top`, `transition: left`.
- [ ] The counter lands on the exact value, not a rounded one, and keeps its thousands separators throughout.
- [ ] The counter does not pin and does not scrub.
- [ ] Staggers cap at about eight items, so the last item never arrives after the visitor has moved on.
- [ ] Parallax is halved or removed below `768px`.
- [ ] No animation runs while the tab is hidden. Use `visibilitychange` to pause anything looped.

## Forms

- [ ] Validation happens on blur and on submit, never on keystroke.
- [ ] The first invalid field receives focus on a failed submit.
- [ ] The submit button is enabled until the first attempt, then shows a loading state that keeps its width.
- [ ] Success replaces the form in place, moves focus to the confirmation, and never navigates away silently.
- [ ] Enter submits a single-step form and advances the wizard's first stage.
- [ ] The phone field has `inputmode="tel"`, email has `inputmode="email"`, and every field has the right `autocomplete` token.
- [ ] A refresh during stage two of the wizard does not lose stage one.

## Performance

- [ ] Every media slot has explicit `width` and `height` (or an `aspect-ratio`), so nothing shifts on load.
- [ ] Cumulative layout shift is under `0.1` on the home page and on a listing page.
- [ ] Below-the-fold media is lazy loaded. The hero media is not.
- [ ] The largest contentful paint element is the hero media or the display line, and it lands under `2.5s` on a throttled 4G profile.
- [ ] Fonts are preconnected and the two families total under about `120KB` over the wire.
- [ ] No scroll listener runs without `{ passive: true }` and without an rAF guard.
- [ ] One scroll loop per page, not one per component.

## Content

- [ ] Every page has real copy. No lorem ipsum, no "coming soon".
- [ ] Prices show their basis ("per person", "twin share") wherever a number appears.
- [ ] The footer carries the agency's real address, phone, email and opening hours.
- [ ] Legal pages exist and are linked: privacy, terms, cookies.
- [ ] The enquiry form's success message tells the visitor what happens next and when.
- [ ] No trip is listed without a duration and a starting price.

## Last pass

- [ ] Open the home page, a listing page and a detail page at `375px`, `768px`, `1280px` and `1920px`.
- [ ] Scroll each one from top to bottom without touching the mouse, and watch for anything that reveals late, twice, or not at all.
- [ ] Turn on reduced motion and repeat that scroll.
- [ ] Tab through each page from the address bar to the footer without touching the mouse.
- [ ] Run Lighthouse on mobile for accessibility and best practices. Fix anything below `95` on accessibility.
