# Enquiry form

**What it is.** The single-step form at the bottom of a page or inside a modal: name, email, phone, a date, a party size and a free-text box, then one button. It is the low-friction version of the enquiry. The two-stage version is `09-enquiry-wizard.md`.

## Anatomy

1. **Section.** `--kairo-bg-alt` background, `padding-block: var(--kairo-section-y)`. Two columns above 1024px: the invitation on the left at `40%`, the form on the right at `56%`, `64px` gap.
2. **Invitation.** Eyebrow, `--kairo-text-h2` heading, one paragraph at `--kairo-text-body`, and three reassurance lines with check icons (no obligation, reply within one working day, no payment online).
3. **Form.** `max-width: 560px`, field stack with `20px` gaps.
4. **Field grid.** First and last name side by side at `1fr 1fr`, everything else full width.
5. **Fields.** Each one is a label above a control, described in `12-form-fields.md`.
6. **Consent.** A single checkbox with the privacy line at `13px`, required.
7. **Submit.** Full-width primary button, `52px` tall, label "Send enquiry".
8. **Success.** The form is replaced in place by a confirmation block: a green check, one line of copy, and a "Send another" text button. The page does not navigate.

## Measurements

| Property | Value |
| --- | --- |
| Form width | `max-width: 560px` |
| Field gap | `20px` |
| Label to control gap | `8px` |
| Control height | `52px` (textarea `140px`) |
| Submit height | `52px` |
| Column split | `40% / 56%`, gap `64px` |
| Section padding | `var(--kairo-section-y)` |

## Fields

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| First name | text | yes | `autocomplete="given-name"` |
| Last name | text | yes | `autocomplete="family-name"` |
| Email | email | yes | `autocomplete="email"`, `inputmode="email"` |
| Phone | tel | no | Country code select plus number, `autocomplete="tel"` |
| Preferred month | select | no | Twelve months plus "Flexible" |
| Party size | select | no | 1 to 8, then "9+" |
| Message | textarea | no | Placeholder gives an example of a useful message, not "Type here" |

## States

| State | Behaviour |
| --- | --- |
| Rest | Field border `1px --kairo-line`, background white |
| Focus | Border `--kairo-green-600`, 2px ring at `rgba(30,107,73,0.18)` |
| Invalid on submit | Border `--kairo-error`, error text `13px` under the field, `aria-invalid="true"`, `aria-describedby` pointing at the error |
| Submitting | Button label swaps to "Sending", button disabled, `aria-busy="true"` |
| Success | Form replaced by the confirmation block, focus moved to its heading |
| Server error | Form stays, a banner above the button explains what to do, entered values are preserved |

## Behaviour

- Validate on submit and on blur, never on every keystroke. A field that turns red while the visitor is typing their email is hostile.
- The first invalid field receives focus on a failed submit, and the page scrolls it into view with `scroll-margin-top` clearing the header.
- Enter in any single-line field submits. Enter in the textarea makes a new line.
- The button is never disabled until the first submit attempt, because a disabled button gives no feedback about what is missing.
- On success, do not clear the form and do not navigate. Replace it, so the visitor sees their action landed.

## Do not

- Do not ask for a date of birth, a passport number or anything the agency does not need at enquiry stage. Every extra field costs enquiries.
- Do not put the phone field first. Email is the lower-friction contact.
- Do not use placeholder text as a label. Labels stay visible above the field.
