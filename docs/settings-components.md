# Settings components

## Conceptual understanding

`obsidian-ui-core` owns the shared Almost Useful settings chrome (`au_` classes) so Obsidian plugins share one visual language without duplicating SCSS.

Settings are grouped into outlined collapsible cards (`au_section-wrapper` + `au_controls-section`). An expanded card has a flat-bottomed header that merges seamlessly into the card's outline; a collapsed card rounds all four corners once its body finishes closing. Inside a card, standard Obsidian `Setting` rows render with native switches for boolean on/off controls, while `TwoWayToggleSetting` and `ThreeWayToggleSetting` provide segmented button tracks for named option pairs or triples where a switch would be ambiguous.

```mermaid
flowchart TB
  Wrapper[au_section-wrapper .au_expanded] --> Section[au_controls-section + ::before outline]
  Section --> Header["Header Setting (.au_controls-header--clickable, z-index 2)"]
  Section --> Collapse[au_controls-collapse grid 0fr ↔ 1fr]
  Collapse --> Clip[au_controls-collapse-inner min-height 0]
  Clip --> Body[au_controls-content padded setting rows]
```

## Technical details

### Collapsible section cards (`src/settings/collapsible-controls-section.ts`, `src/styles/settings.scss`)

- `createCollapsibleControlsSection` creates the header directly via `new Setting(sectionEl).setClass('au_controls-header').setClass('au_controls-header--clickable')` and appends `.au_collapse-arrow` to `headerSetting.settingEl`.
- The header is keyboard-accessible (`role="button"`, `tabindex="0"`, `aria-expanded`, toggling on click, `Enter`, or `Space`).
- `createCollapsibleSectionContent` creates the three-layer body (`au_controls-collapse` → `au_controls-collapse-inner` → `au_controls-content`) so the animated grid row closes cleanly to `0fr`.
- `.au_controls-section::before` draws the 2px card outline at `z-index: 1` using `--au-section-outline` (default `--setting-items-background`, overridden to the clickable header wash via `:has(> .au_controls-header--clickable)`). The header sits above it at `z-index: 2` with an opaque `--background-primary` base and a matching `::before` wash so no outline seam shows along the top corners.
- `.au_controls-content` uses symmetric `var(--size-4-3)` padding and zeroes top/bottom outer margins on first/last `.setting-item` and `.au_setting` children.
- `.au_setting--nested` indents dependent rows with `margin-inline-start` and a `::before` vertical guide outside the card so Obsidian 1.15+ rounded `.setting-item` borders remain intact.
- `.au_input-medium` sizes text-field controls (`flex: 0 1 20rem`, `min-width: 11rem`) so long paths and URLs stay readable even alongside an action button.
- `body.mod-macos` mixes `--text-normal` into `--interactive-hover` on `.au_controls-section`, `.au_support-btn-set`, and `.au_notice` so plain secondary buttons highlight visibly on hover on macOS.

### Segmented toggles (`src/styles/two-way-toggle.scss`, `src/styles/three-way-toggle.scss`)

- Both toggle settings keep `flex-wrap: nowrap` on desktop with `.setting-item-info { flex: 1 1 0; min-width: 0; }` so long descriptions wrap beside the control rather than pushing the track onto a second line.
- Tracks use equal-width CSS grid columns (`repeat(2, minmax(0, 1fr))` / `repeat(3, minmax(0, 1fr))`) with 1px borders overlapped via `margin-inline-start: calc(-1 * var(--border-width))`.
- Narrow viewports (`@container (max-width: 25rem)` for two-way, `28rem` for three-way) wrap the control below the description at full width.

### Accordion and support bar (`src/styles/toggle-accordion.scss`, `src/styles/support-button-set.scss`)

- `ToggleAccordionSetting` uses the same `::before` outline behind its header `Setting` and zeroes margins on its header and first/last body items.
- `createSupportButtonSet` strips Obsidian 1.15+ `.setting-item` borders, vertically centers the heading paragraph (`margin: 0`) against the buttons, and uses logical `text-align: end`.

### Stylesheet bundling (`src/index.ts`)

- `src/index.ts` imports `./styles/settings.scss`, while component modules import their own colocated SCSS files (`two-way-toggle.scss`, `three-way-toggle.scss`, `toggle-accordion.scss`, `notices.scss`, `support-button-set.scss`). Consumers importing from `@almostuseful/obsidian-ui-core` do not need a separate `@use` of `styles/index.scss`.

## Technical Gotchas

- **Never wrap the collapsible header `Setting` inside an extra `div.au_controls-header`.** Obsidian 1.15+ styles every `.setting-item` as its own rounded card with bottom margin; nesting a `Setting` inside a padded header wrapper renders a floating inner card and leaves a vertical seam beside the chevron.
- **Keep `.au_collapse-arrow` separate from `position: relative` rules.** Grouping `.au_collapse-arrow` with `.setting-item-info` and `.setting-item-control` under `.au_controls-header--clickable` overrides its `position: absolute` with higher specificity and pushes it into flex flow. Give it only `z-index: 1`.
- **Keep padding off `.au_controls-collapse-inner`.** Vertical padding on the `0fr` grid item becomes a minimum height and leaves an empty strip below collapsed headers.
- **Do not use Sass `& + &` inside nested selectors.** Inside `.au_two-way-toggle-setting .au_two-way-toggle-option`, `& + &` expands to `.au_two-way-toggle-setting .au_two-way-toggle-option + .au_two-way-toggle-setting .au_two-way-toggle-option`, which never matches. Write `& + .au_two-way-toggle-option` instead.
- **Keep segmented toggle container queries `max-width`, not `min-width`.** Obsidian's `.vertical-tab-content` sets `container-type: inline-size`, so a `min-width` query activates on desktop instead of narrow/mobile screens.
