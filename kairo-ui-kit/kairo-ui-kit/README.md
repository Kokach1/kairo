# Kairo UI Kit

A build kit for the Kairo travel site. It describes how the site should look, move and lay out, in enough detail that a coding agent can build a page without inventing structure.

It was extracted from three reference travel sites the client picked as the feel he wants. Only structure, layout and behaviour were taken. The kit is structure, layout and behaviour only: write Kairo's own words.

## What is inside

| Folder | What it holds | Read it when |
| --- | --- | --- |
| `tokens/` | Colour, type, spacing, radii, shadows, motion as CSS custom properties, plus a Tailwind config snippet and the two reference documents behind them (palette, typography) | First. Nothing else makes sense until tokens are loaded |
| `components/` | One file per interface element: anatomy, states, measurements, behaviour | When building a specific piece of UI |
| `motion/` | Every animation in the reference set, with trigger, duration, easing and end state, plus React reference code for the counter and the reveal | When wiring animation |
| `patterns/` | Ordered section lists for a home page, a listing page and a detail page | When laying out a whole page |
| `checklist.md` | What to verify before shipping | Before the first deploy and before every later one |

## Read in this order

1. `tokens/palette.md` and `tokens/typography.md`. These are the two decisions everything else inherits.
2. `tokens/colors.css`, `tokens/typography.css`, `tokens/spacing.css`, `tokens/motion.css`. Load them once at the app root.
3. `tokens/tailwind.config.js` if the project uses Tailwind. It maps the same tokens to utility names.
4. `components/README.md`. It is an index that tells you which component file owns which element.
5. `motion/README.md`, then the motion file for the effect you are building.
6. `patterns/home.md`, `patterns/listing.md`, `patterns/detail.md` for page assembly.
7. `checklist.md` before you call anything done.

## The one paragraph to hand your coding agent

> Build the Kairo site as a React app (Vite or Next, either is fine) with Tailwind. Start by loading every file in `tokens/` at the app root: the CSS custom properties are the single source of truth, and the Tailwind config maps to them, so never hard-code a hex, a font size or a duration anywhere else. Then build pages only from the structures in `patterns/`, composing the pieces documented in `components/` one at a time, and adding animation exactly as `motion/` specifies: triggers in view, once, with the stated duration and easing, and a reduced-motion path that shows the final state immediately. Every media slot is described by role and aspect ratio, so fill it from the project's own assets and keep the stated ratio. Where a component file gives a measurement, use it rather than an eyeballed value. Write Kairo's own copy throughout. Finish by running `checklist.md` item by item and fixing anything that fails.

## Conventions used in this kit

- Sizes are `rem` with `1rem = 16px` unless a line says otherwise. Fluid sizes are written as `clamp(min, preferred, max)`.
- Every design token is a CSS custom property named `--kairo-*`. Never reference a raw hex outside `tokens/colors.css`.
- Layout uses a 12 column grid with a max content width of `1200px` and a page gutter that grows with the viewport (see `tokens/spacing.css`).
- "Media slot" means a place a picture or a video goes. Each one is described by its role, its aspect ratio and its crop, never by a file.
- Motion values are quoted from the reference behaviour: duration in ms, easing as a named curve or a `cubic-bezier`.

## Stack assumptions

- React 18+ and TypeScript. The reference code in `motion/reference/` is `.jsx` and drops into either.
- Tailwind 3.4+ with the config in `tokens/tailwind.config.js` merged into `theme.extend`.
- No animation library is required. `motion/` uses the native `IntersectionObserver` and `requestAnimationFrame`. Where a scroll-scrubbed effect is specified, `motion/05-pinned-sections.md` names the two acceptable routes.
- Fonts load from Google Fonts with `display=swap`, preconnected in `index.html`. The exact families and weights are in `tokens/typography.md`.

## What this kit deliberately does not do

- It does not fix the content. Page copy, trip names, prices and media come from Kairo and its client.
- It does not prescribe a backend. The enquiry form and the wizard define the fields, order and validation only.
