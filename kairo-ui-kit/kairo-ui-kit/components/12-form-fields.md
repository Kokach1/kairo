# Form fields

**What it is.** The controls inside both enquiry forms: text input, email, tel, select, textarea, checkbox, radio pill, and the date field. All of them share one frame, one focus treatment and one error treatment, so a form reads as one object.

## The shared frame

- Label above the control, `15px / 600`, `8px` gap, never a placeholder standing in for a label.
- Control background white, `1px solid --kairo-line`, radius `6px`.
- Height `clamp(48px, 0.8vw + 44.8px, 64px)` for single-line controls.
- Horizontal padding `16px`, text `16px / 1.5`, colour `--kairo-ink`.
- Placeholder `--kairo-ink-muted` at 70%, used only for an example, never for the field's name.
- Hint line under the control at `13px`, `--kairo-text-muted`, `6px` gap.
- Error line in the same position, `13px`, `--kairo-error`, with a `12px` warning icon.

## Text, email and tel

| Property | Value |
| --- | --- |
| Height | `clamp(48px, 0.8vw + 44.8px, 64px)` |
| Padding | `0 16px` |
| Font | `16px / 1.5`, text face |
| Radius | `6px` |
| Autocomplete | `given-name`, `family-name`, `email`, `tel`, `postal-code` |

Phone is a country-code select at `96px` wide joined to the number input, with no gap between them: the select gets a right border only, the input a left radius of 0.

## Select

- Same frame as the input, with a `20px` chevron at `12px` from the right.
- Keep the native `<select>` for reliability. Style the wrapper, hide the native arrow with `appearance: none`, draw the chevron.
- If the option list is long (destinations, countries), replace it with a custom picker: a trigger button, a popover `min(22rem, 100%)` wide with `0.9rem` radius, a sticky search field at the top of the popover, `0.5rem` padding, and options at `44px` tall. The popover opens above the trigger when there is no room below.
- Popover shadow `--kairo-shadow-lg`, border `1px --kairo-line`, max height `min(18rem, 100vh - 2rem)` with its own scroll.

## Textarea

- `min-height: 120px`, `padding: 14px 16px`, `resize: vertical`, same border and focus treatment.
- Character counter bottom-right at `12px` muted, only when a limit exists.

## Checkbox

- `20px` square, `2px` radius, `1px --kairo-line` border, white fill.
- Checked: green-800 fill, white tick, tick draws over `200ms`.
- Label to the right, `15px / 1.5`, with the whole label clickable.
- Indeterminate state for a parent facet: a horizontal dash, same fill.

## Radio pill (destination multi-select)

- One pill per destination in a `4` column grid, `12px` gap, `2` columns below 640px.
- Rest: `1px --kairo-line` border, white fill, `15px / 600` ink label, `48px` tall, centred.
- Hover: border `--kairo-green-600`.
- Selected: green-800 fill, white label, a `16px` check icon appears on the left, `6px` gap.
- Focus: 2px ring outside the pill.
- The input is visually hidden but present, so the keyboard and screen reader get a real checkbox.

## Date field

- A text input showing `DD MMM YYYY`, with a `18px` calendar icon on the right.
- Clicking anywhere opens a popover calendar: `320px` wide, `0.9rem` radius, month header with prev and next arrow buttons, a weekday row at `11px` uppercase muted, a 7 column day grid with `36px` cells, today outlined, selected day filled green-800, and a footer with "Clear" and "Today".
- `min` is today. Past dates are not selectable and are rendered at 35% opacity.
- Typing a date by hand works. The picker is an accelerator, not the only route.

## States

| State | Border | Background | Text | Extra |
| --- | --- | --- | --- | --- |
| Rest | `1px --kairo-line` | white | ink | none |
| Hover | `1px --kairo-line` | white | ink | cursor text or pointer |
| Focus | `1px --kairo-green-600` | white | ink | 2px ring `rgba(30,107,73,0.18)` |
| Filled | `1px --kairo-line` | white | ink | none |
| Invalid | `1px --kairo-error` | white | ink | error line, `aria-invalid` |
| Invalid and focused | `1px --kairo-error` | white | ink | error line plus a red-tinted ring |
| Disabled | `1px --kairo-line` | `--kairo-green-100` | muted | `cursor: not-allowed` |
| Read only | `1px --kairo-line` | transparent | muted | no focus ring |

## Behaviour

- The focus ring is drawn with `box-shadow`, not `outline`, so it follows the radius. Keep `outline: none` paired with a visible ring, never alone.
- Validate on blur and on submit. Never on keystroke.
- Error text is inserted with `aria-live="polite"` so it is announced once, and the field references it with `aria-describedby`.
- Inputs use `font-size: 16px` minimum. Anything smaller makes iOS zoom the page on focus.
- Selects and dates open with the keyboard: `Enter` or `Space` opens, arrows move, `Escape` closes and returns focus to the trigger.

## Do not

- Do not float the label into the field on focus. The label stays above, always visible.
- Do not use a red border without error text. Colour alone is not an error message.
- Do not use `outline: none` without a replacement. It is the single most common accessibility failure in a styled form.
