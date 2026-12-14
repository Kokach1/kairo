# Clip-path and curtain reveals

**What it is.** A shape opening to reveal what is behind it, rather than an element fading in. The references use three versions: a curtain that splits from the centre, a panel that clips upward, and a menu that unfolds column by column.

## Form 1: curtain reveal (media)

Two halves covering the media, each sliding outwards to the edge.

```css
.k-curtain { position: relative; overflow: hidden; }
.k-curtain::before,
.k-curtain::after {
  content: "";
  position: absolute;
  top: 0; bottom: 0;
  width: 50%;
  background: var(--kairo-green-900);
  transform: scaleX(1);
  transition: transform var(--kairo-dur-reveal) var(--kairo-ease-out-quart);
  pointer-events: none;
  z-index: 2;
}
.k-curtain::before { left: 0;  transform-origin: left center; }
.k-curtain::after  { right: 0; transform-origin: right center; }

.k-curtain.is-revealed::before,
.k-curtain.is-revealed::after { transform: scaleX(0); }

/* the media itself settles from a slight overscale at the same time */
.k-curtain > * {
  transform: scale(1.03);
  transition: transform var(--kairo-dur-reveal) var(--kairo-ease-out-quart);
}
.k-curtain.is-revealed > * { transform: scale(1); }
```

| Property | Value |
| --- | --- |
| Trigger | `IntersectionObserver`, `threshold: 0.4` |
| Duration | `900ms` |
| Easing | `--kairo-ease-out-quart`, `cubic-bezier(0.22, 1, 0.36, 1)` |
| Media scale | `1.03` to `1`, same duration and easing |
| Fires | Once, then unobserve |

The `1.03` overscale is what makes the curtain read as a curtain rather than a wipe: the picture is still settling when the panels clear.

## Form 2: clip-path panel

For menu panels and overlays. The panel is clipped from the top, leaving a `10%` sliver, then opens to full height while its opacity comes up.

```css
.k-clip-panel {
  clip-path: inset(0 0 10% 0);
  opacity: 0;
  transition: clip-path var(--kairo-dur-slower) var(--kairo-ease-out-expo),
              opacity var(--kairo-dur-slower) var(--kairo-ease-out-expo);
}
.k-clip-panel.is-open { clip-path: inset(0 0 0 0); opacity: 1; }
```

| Property | Value |
| --- | --- |
| Start | `inset(0 0 10% 0)`, `opacity: 0` |
| End | `inset(0 0 0 0)`, `opacity: 1` |
| Duration | `600ms` |
| Easing | `--kairo-ease-out-expo` |
| Columns inside | Same clip, `100ms` stagger between columns |
| Headings inside | `y: -50%` to `0`, `1000ms`, `power2.out`, `100ms` stagger, starting `100ms` after the panel |

The nested timing is the point: panel first, columns `100ms` apart, headings after. Three layers arriving in order reads as choreography; three arriving together reads as a flash.

## Form 3: overlay on a card

A card's hover overlay using `clip-path` instead of a fade:

| Property | Value |
| --- | --- |
| Rest | `clip-path: inset(0 0 100% 0)` (hidden from the bottom) |
| Hover | `clip-path: inset(0 0 0 0)` |
| Duration | `400ms` |
| Easing | `--kairo-ease-standard` |
| Contents | Fade and rise `12px` to `0`, `400ms`, starting `100ms` after the clip begins |

## Behaviour

- `clip-path` animates on the compositor in current browsers, so it is safe for one or two elements per screen. Do not run it on twenty cards at once; use the fade there.
- Always pair a clip with a fallback for browsers that do not animate it: the end state must be the visible state, so an unanimated browser shows the content.
- The curtain panels must be `pointer-events: none` so a click during the reveal reaches the link underneath.

## Reduced motion

All three jump to the open state with no transition. The media sits at `scale(1)`.

## Do not

- Do not use `clip-path` on text. Subpixel clipping makes the glyph edges shimmer.
- Do not animate `inset()` with `%` values on a very tall element. The percentage is of the element, so a `3000px` panel travels far more than a `300px` one and the speed feels inconsistent. Use `px` values for tall panels.
