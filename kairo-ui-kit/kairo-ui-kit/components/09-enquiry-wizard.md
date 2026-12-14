# Two-stage enquiry wizard

**What it is.** The enquiry split into two screens. Stage one collects the trip: where, when, how long, who is travelling, what budget. Stage two collects the person: name, email, phone. A step indicator and a "Proceed to next step" button carry the visitor between them, and the whole thing never leaves the page.

The reference runs this as a single page with two stacked blocks, one hidden at a time, a heading that changes from "Your trip" to "Your details", and a two-item progress indicator. That is the behaviour to copy: it is a stage swap, not a new route.

## Anatomy

1. **Shell.** Centred column, `max-width: 720px`, `padding-block: var(--kairo-section-y)`.
2. **Heading block.** Eyebrow, then a heading that changes with the stage: "Your trip" then "Your details". One line of supporting copy under it.
3. **Step indicator.** Two items, numbered, side by side, joined by a `1px` rule. Active item: green-600 number and ink label. Completed item: green check icon. Upcoming item: `--kairo-text-muted`.
4. **Stage 1 fields, in order:**
   - **Destination.** Multi-select pills, one per destination, `48px` tall, `--kairo-radius-md`, in a 4 column grid (2 on mobile). Selected: green-800 fill, white text, green check.
   - **Arrival date.** A text input that opens a date popover, `min` set to today, with "Clear" and "Today" actions in the popover footer.
   - **Travel period.** A select. "Exact dates", "Flexible by a week", "Flexible by a month", "Not sure yet".
   - **Travellers.** Two selects side by side: adults, children.
   - **Budget.** A select with a helper line under it explaining what the bands mean, in `13px` muted.
   - **Anything else.** Textarea, `120px`, optional.
5. **Stage 2 fields, in order:** first name, last name, email, country code plus phone.
6. **Controls.** Stage 1: primary button "Proceed to next step", right aligned. Stage 2: a text button "Back" on the left and the primary submit "Send enquiry" on the right.
7. **Validation.** Per stage. Stage 1 cannot advance until destination and arrival date are present. Stage 2 cannot submit until first name, last name and email are valid.

## Measurements

| Property | Value |
| --- | --- |
| Shell width | `max-width: 720px` |
| Group gap | `32px` between field groups, `20px` within |
| Label | `15px / 600` above the control, `8px` gap |
| Destination pill | `48px` tall, `16px` horizontal padding, radius `6px` |
| Destination grid | 4 columns, gap `12px`, 2 columns below 640px |
| Control height | `clamp(48px, 0.8vw + 44.8px, 64px)` |
| Step indicator | `32px` circle, `8px` gap to label, `13px` labels |
| Button row | `32px` above, buttons `48px` tall |

## States

| State | Behaviour |
| --- | --- |
| Stage 1 rest | Stage 2 not in the DOM or hidden with `hidden`, indicator on item 1 |
| Proceed pressed with missing data | The missing group gets a red outline, an error line under it, focus moves to the first problem, nothing advances |
| Proceed pressed and valid | Stage 1 hides, stage 2 shows, heading swaps to "Your details", indicator moves to item 2, scroll position resets to the top of the shell |
| Back pressed | Stage 2 hides, stage 1 shows with all values intact, indicator returns to item 1 |
| Submitting | Submit button shows "Sending", disabled, `aria-busy` set |
| Success | Whole shell replaced by a confirmation block with the reference number, if the backend returns one |
| Reduced motion | The stage swap is instant. No slide, no fade |

## Behaviour

- The swap is a hard show/hide with a `150ms` cross-fade at most. Do not slide the stages horizontally: on a phone that implies a swipe gesture the form does not support.
- State lives in one object. Going back must not lose a value, and a page refresh during stage 2 should not silently drop stage 1, so persist to `sessionStorage` and clear it on success.
- The browser back button leaves the page rather than returning to stage 1. If the client wants back to work, push a history entry per stage; otherwise leave it and say so in the QA notes.
- Enter on any field in stage 1 triggers Proceed. Enter in stage 2 triggers submit.
- The step indicator is not a control. It shows progress; it does not navigate.
- Announce the stage change: the heading block gets `aria-live="polite"` so a screen reader hears "Your details" when the stage swaps.

## Implementation notes

```jsx
const [stage, setStage] = useState(1);
const [data, setData] = useState(initial);

const next = () => {
  const errors = validateStage1(data);
  if (Object.keys(errors).length) return showErrors(errors);
  setStage(2);
  headingRef.current?.focus(); // moves the reader, and the live region announces
};
```

## Do not

- Do not split into three or more stages. Two is the whole idea: trip, then person.
- Do not put a payment step in the wizard. It is an enquiry, not a booking.
- Do not validate stage 1 when the visitor is still on stage 1 and has typed nothing. Validate on Proceed.
