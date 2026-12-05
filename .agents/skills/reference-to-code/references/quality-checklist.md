# Visual quality checklist

Walk this list before finishing any frontend change. Every "no" is a bug.

## Tokens and consistency

- [ ] No hard-coded colors, radii, shadows, font sizes or durations in components; everything resolves to `tokens.css`.
- [ ] Text uses only the four ink steps (.96 / .74 / .52 / .42) plus semantic colors for state.
- [ ] Only the extracted radii are used: 6, 8, 10, 12, 18, pill.
- [ ] Font sizes come from the type tokens; at most one 17px title per page; nothing larger except the 20px metric.
- [ ] Numbers are tabular and right-aligned in tables.

## Layout and density

- [ ] Rows are 36px, controls 30px (26px compact), tags 20px, chips 22px.
- [ ] Content inset is 14px inside panels; no padding larger than 24px around page content.
- [ ] At most one level of nesting inside a panel (callouts only); no card in card in card.
- [ ] No decorative icons, illustrations, gradients (outside overlay glass) or metric tiles without an action.
- [ ] Works at 1280x800 and 1440x900; the sidebar collapses to icons and nothing overflows horizontally.

## States

- [ ] Every data view has loading (skeleton matching the final layout), empty (with next action) and error (with retry) states.
- [ ] Hover, focus-visible, active/pressed, selected and disabled are all distinct and visible.
- [ ] Focus is visible on every interactive element (`--ring-focus`), keyboard order follows reading order, dialogs trap focus and restore it on close.
- [ ] Status is never conveyed by color alone (tag text or icon accompanies it).
- [ ] Contrast: body text (`--ink`, `--ink-2`) on `--canvas` meets WCAG AA in both themes; `--ink-3` only for non-essential meta.
- [ ] Checked in the light and the dark theme (toggle in the top bar); no color is hard-coded for one theme only.

## Motion

- [ ] Every animation maps to a state change and uses a `--dur-*` token / `motion.ts` preset.
- [ ] Movement ≤ 10px, no overshoot, no bounce.
- [ ] With `prefers-reduced-motion: reduce`, the UI shows final states without movement.

## Verification

- [ ] `bun check` passes at the repository root.
- [ ] `bun run test:e2e` passes in `apps/console` and the screenshots in `apps/console/test-results/` were looked at.
- [ ] Compared side by side with the closest reference frame in `references/frames/`.
