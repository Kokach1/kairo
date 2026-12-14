# Filtered listing grid

**What it is.** The results page: a filter rail on the left, a toolbar across the top of the results, and a grid of trip cards. The reference version keeps the rail sticky while the grid scrolls, collapses the rail into an accordion sheet on mobile, and shows a live count of matching trips on the filter button.

## Anatomy

1. **Page header.** A short title block: eyebrow, `--kairo-text-display-l` title, one line of description, and a count of total trips.
2. **Layout.** Two columns above 1200px: rail `300px`, results `1fr`, `48px` gap. Below 1200px the rail becomes a horizontal "Filters" button above the grid, opening a full-height sheet.
3. **Filter rail.** Sticky at `top: calc(var(--kairo-header-height) + 24px)`.
   - **Rail title.** "Filters" plus a circular count pill, `24px` diameter, `11px` text, `--kairo-green-100` background.
   - **Groups.** One accordion per facet: destination, duration, style, price band. Trigger is a row with the group name at `19px` weight 500 and a chevron that rotates `180deg` over `300ms`. Body holds checkboxes or radio pills.
   - **Clear.** A text button "Clear all filters" at the bottom of the rail, only rendered when at least one filter is active.
4. **Toolbar.** Left: result count, "24 trips". Right: a sort select, and on mobile the "Filters" button with the count pill.
5. **Grid.** Three columns at 1200px and up, two at 768 to 1199, one below. `24px` gap.
6. **Empty state.** Centred block with one line of copy, a "Clear filters" button, and three suggested trips from the widest facet.

## Measurements

| Property | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Rail width | `300px` | sheet | sheet |
| Rail sticky offset | `header + 24px` | n/a | n/a |
| Rail group padding | `20px 0` | `16px 20px` | `16px 20px` |
| Rail trigger size | `19px / 1.2 / 500` | `16px` | `16px` |
| Grid columns | 3 | 2 | 1 |
| Grid gap | `24px` | `20px` | `16px` |
| Toolbar height | `56px` | `52px` | `48px` |
| Filter sheet radius | n/a | `16px 16px 0 0` | `16px 16px 0 0` |

## States

| State | Behaviour |
| --- | --- |
| No filters | Rail shows groups open by default, clear button hidden, count pill hidden |
| One or more filters | Clear button appears, count pill shows the number of active facets, results update immediately |
| Group collapsed | Chevron at `0deg`, body `display: none`. Collapsed state is remembered in the URL only if the design needs deep links |
| Filter applying | Results fade to `60%` for `150ms`, then reflow. Cards do not re-animate their stagger, only the newly inserted ones do |
| No results | Empty state replaces the grid, rail stays usable |
| Mobile sheet open | Body scroll locked, sheet slides from the bottom over `300ms`, backdrop `rgba(10,36,24,0.45)` |

## Behaviour

- Filtering is instant and client-side when the result set is under about 200 trips. Above that, debounce `250ms` and fetch.
- The count in the button and the count in the toolbar always match. One source of truth: the filtered array length.
- Multi-select within a facet is OR, between facets is AND. State that in a hint under the first group, because visitors get it wrong.
- The URL carries the filter state (`?destination=maldives&duration=7`), so a filtered view can be shared and the back button restores it.
- Selecting a filter must not move the scroll position. Update results in place.
- Keyboard: the rail is a list of checkbox groups, not a div soup. Use real `input[type=checkbox]` with a visible focus ring, or `role="checkbox"` with the arrow keys handled.

## Implementation notes

```jsx
const [filters, setFilters] = useState(() => readFiltersFromUrl());
const results = useMemo(() => applyFilters(trips, filters), [trips, filters]);

<div className="grid gap-12 lg:grid-cols-[300px_1fr]">
  <aside className="lg:sticky lg:top-[calc(var(--kairo-header-height)+24px)] lg:self-start">
    <FilterGroups value={filters} onChange={setFilters} />
  </aside>
  <div>
    <Toolbar count={results.length} onOpenFilters={() => setSheetOpen(true)} active={activeCount(filters)} />
    <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {results.map((t) => <TripCard key={t.id} trip={t} />)}
    </div>
  </div>
</div>
```

## Do not

- Do not animate the grid reflow with a height transition. Let it snap and fade the container.
- Do not put the sort control in the rail. It belongs with the results it changes.
- Do not make the visitor press "Apply". Every reference filters live.
