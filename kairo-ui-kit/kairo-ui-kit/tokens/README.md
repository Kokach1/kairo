# Tokens

Load these four CSS files once, at the app root, in this order. Then load nothing else that hard-codes a value.

| File | Contains | Open it when |
| --- | --- | --- |
| `colors.css` | The green ramp, neutrals, semantic aliases, scrims, focus colours | You need a colour, a border colour, a scrim or a focus ring |
| `typography.css` | Families, weights, the fluid size ramp, line heights, tracking, heading and text classes | You set type, or you are unsure which face a role uses |
| `spacing.css` | Space ramp, page rhythm, layout primitives, radii, shadows, z-index | You set a gap, padding, radius, elevation or stacking order |
| `motion.css` | Durations, staggers, four easing curves, distances, the reduced-motion block | You animate anything |
| `tailwind.config.js` | The same tokens as Tailwind utilities | The project uses Tailwind. Merge into `theme.extend` |
| `palette.md` | The palette with usage and measured contrast ratios | You need to justify or check a colour pairing |
| `typography.md` | What makes the reference type work, two free pairings, the full scale table | You are choosing fonts or setting up the type scale |

## Order of load

```html
<link rel="stylesheet" href="/tokens/colors.css">
<link rel="stylesheet" href="/tokens/typography.css">
<link rel="stylesheet" href="/tokens/spacing.css">
<link rel="stylesheet" href="/tokens/motion.css">
```

`typography.css` assumes `colors.css` has already defined the semantic aliases it references.

## The rule

A component file may reference `var(--kairo-*)`. It may not contain a hex value, a pixel font size, a raw duration or a raw cubic-bezier. If a component needs a value that is not here, add the token to the right file in this folder first, then use it. That is what keeps a page assembled from twelve different documents looking like one site.
