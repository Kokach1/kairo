# Motion

Every animation in the reference set, written so it can be rebuilt without watching the sites again. Each file states the trigger, the duration, the easing, the start and end values, and the reduced-motion fallback.

| File | Effect | Where it appears |
| --- | --- | --- |
| `01-scroll-reveal.md` | The base reveal: a block rises and fades in when it enters view, once | Every section, every card, every heading |
| `02-stagger.md` | Items in a group reveal one after another | Card grids, menu panels, headline words |
| `03-parallax.md` | Media and image stacks drift at a different speed from the scroll | Hero media, image montages, horizontal galleries |
| `04-clip-path-reveals.md` | A panel, curtain or overlay opens to reveal what is behind it | Image reveals, menu panels, page transitions |
| `05-pinned-sections.md` | A section holds still while its content moves sideways | Horizontal galleries, process drawers, destination rails |
| `06-counting-numbers.md` | Numbers count from zero and settle, once, in view | The stat band. The client asked about this one by name |
| `reference/Counter.jsx` | The counting number, as a drop-in React component | Copy it into the project |
| `reference/Reveal.jsx` | The in-view reveal wrapper, as a drop-in React component | Wrap any block that should reveal |

## The system in one paragraph

Three curves and one rule. Reveals use `--kairo-ease-out-expo` (`cubic-bezier(0.16, 1, 0.3, 1)`) because it moves fast then settles for a long time, which reads as confident rather than bouncy. Interface transitions use `--kairo-ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`) because it starts and ends on screen. Scrub-driven motion uses `linear`, because the scroll is the clock. The rule: everything that plays on entering the viewport plays once, and everything that responds to a pointer plays every time.

## Numbers you will reuse

| What | Value |
| --- | --- |
| Standard block reveal | `900ms`, `--kairo-ease-out-quart`, `y: 40px` to `0`, opacity `0` to `1` |
| Heading reveal with blur | `1600ms`, `--kairo-ease-out-expo`, `y: 40px` to `0`, `blur(20px)` to `0` |
| Word stagger inside a heading | `200ms` between words, `1000ms` each, `--kairo-ease-out-expo` |
| Card grid stagger | `100ms` to `150ms` between items, `1000ms` each |
| Counter | `1500ms` per number, `300ms` between numbers, `easeOutQuad` |
| Curtain or clip reveal | `900ms`, `--kairo-ease-out-quart` |
| Menu panel | `300ms` open, `600ms` for a full-width mega panel |
| Header colour change | `400ms`, `--kairo-ease-standard` |

## The three rules

1. **Once per page for anything triggered by entering the viewport.** Replaying on scroll back reads as a bug. Counters, reveals and staggers all disconnect their observer after firing.
2. **The final state is the accessible state.** Every effect must render its end state when the user prefers reduced motion, and when JavaScript has not run. Never leave content at `opacity: 0` in the stylesheet.
3. **Never animate a layout property.** Animate `transform` and `opacity`. If a height must change, animate a wrapper's `transform` or use `grid-template-rows: 0fr` to `1fr`, never `height: auto`.
