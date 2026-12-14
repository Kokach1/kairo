# Buttons

**What it is.** Five button types, each with one job, plus two icon controls. Every one of them reads its colour from the tokens, so the whole set re-themes from one file.

## The five types

| Type | Class | Use | Never use for |
| --- | --- | --- | --- |
| Primary | `.k-btn--primary` | The single main action on a screen: "Plan your trip", "Send enquiry", "Check availability" | Secondary actions, navigation between sections |
| Secondary | `.k-btn--secondary` | The second action beside a primary: "View itinerary", "Back" | The only action on a screen, where primary belongs |
| Quiet | `.k-btn--quiet` | A third action, or an action inside a dense row | Anything the visitor must notice |
| Text link | `.k-btn--text` | Inline actions and "Read more" | Anything that needs weight |
| Icon button | `.k-btn--icon` | Close, search, favourite, menu | Anything with a label that matters |

## Anatomy

Every button is: optional leading icon, a label, optional trailing arrow, `gap: 8px`, centred. Height is set by size, not by padding alone, so a button with an icon and one without are the same height.

The trailing arrow is the reference's signature: a `20px` arrow that travels `4px` to the right on hover, inside the button, with the label staying put. That single movement is the whole micro-interaction. Do not also change the background on text buttons.

## Measurements

| Size | Height | Padding | Label size | Radius | Used for |
| --- | --- | --- | --- | --- | --- |
| Small | `40px` | `0 16px` | `14px / 600` | `6px` | Inside cards, table rows |
| Medium | `48px` | `0 24px` | `15px / 600` | `6px` | The default |
| Large | `56px` | `0 32px` | `16px / 600` | `6px` | Hero and closing bands |
| Icon | `40px` square | `0` | n/a | `full` | Header and card controls |
| Arrow-only | `44px` circle | `0` | n/a | `full` | Newsletter submit, carousel arrows |

Label tracking is `+0.02em`. Icons are `18px` at small and medium, `20px` at large.

## States

| State | Primary | Secondary | Quiet | Text | Icon |
| --- | --- | --- | --- | --- | --- |
| Rest | green-800 fill, white label | transparent, `1px` green-800 border, green-800 label | transparent, ink label | transparent, green-700 label with underline at 0 width | transparent, ink icon |
| Hover | green-700 fill | green-100 fill, border stays | `--kairo-green-100` fill | underline at 100% width over `300ms` | `--kairo-green-100` fill |
| Active | green-800 fill, `translateY(1px)` | green-100 fill, `translateY(1px)` | same as hover | same | `scale(0.96)` |
| Focus visible | 2px ring green-600, offset 2px | same | same | 2px ring, offset 2px | 2px ring |
| Disabled | 40% opacity, `cursor: not-allowed`, no hover | 40% opacity | 40% opacity | 40% opacity | 40% opacity |
| Loading | label swapped for a 16px spinner, width locked to the previous label width | same | n/a | n/a | n/a |

On inverted green sections, primary becomes white fill with green-800 label, and secondary becomes a white outline with a white label. Focus rings on those become white.

## Behaviour

- Hover transitions run at `150ms` `--kairo-ease-standard`. The arrow travels over `300ms`. Two speeds is deliberate: the surface reacts fast, the arrow lingers.
- Only one primary button per screen. If a screen seems to need two, one of them is secondary.
- A button that submits a form stays enabled until the first submit, then shows the loading state. A permanently disabled submit gives no clue about what is missing.
- Loading swaps the label for a spinner but keeps the button's width, so nothing on the page moves.
- Icon buttons need an `aria-label`. The icon alone is never the accessible name.
- A button that navigates is an `<a>`. A button that acts is a `<button>`. Do not swap them for styling convenience.

## Implementation notes

```jsx
<a href="/plan" className="k-btn k-btn--primary k-btn--md">
  <span>Plan your trip</span>
  <ArrowIcon className="k-btn__arrow" />
</a>
```

```css
.k-btn--md { height: 48px; padding: 0 24px; border-radius: var(--kairo-radius-md); }
.k-btn__arrow { transition: transform var(--kairo-dur-base) var(--kairo-ease-standard); }
.k-btn:hover .k-btn__arrow { transform: translateX(4px); }
```

## Do not

- Do not use a filled green button for "Read more" or a carousel arrow. Fill means "this is the action".
- Do not add a shadow to a button. The kit has no shadowed buttons; the header's CTA sits on a hairline, not a float.
- Do not make the label uppercase. The eyebrow is the only uppercase text in the system.
