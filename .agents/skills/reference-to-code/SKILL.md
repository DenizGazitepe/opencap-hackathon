---
name: reference-to-code
description: Use whenever you implement or modify frontend components, layouts, styles or animations in apps/console. It holds the visual reference (Lio product-interface demos), the extracted design tokens, component specs, motion rules and the visual quality checklist the console must meet.
---

# Reference to code

The console (`apps/console`) is styled after the **product interfaces** shown on <https://www.lio.ai/product/invoice-agents>: the animated, hand-coded product demos embedded on that page. The marketing page around them (serif headlines, black square buttons, photography) is **not** the reference.

## When to use

Before you create or change any component, layout, token, style or animation in `apps/console`. Read only the reference files the task needs.

| Task                                      | Read                                                                                                       |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| Any visual change                         | [design-guidelines](references/design-guidelines.md), [quality-checklist](references/quality-checklist.md) |
| Colors, type, radii, shadows, spacing     | [design-tokens](references/design-tokens.md)                                                               |
| Building or restyling a component         | [component-specs](references/component-specs.md)                                                           |
| Transitions, entrance, feedback animation | [motion-guidelines](references/motion-guidelines.md)                                                       |
| Checking against the source visually      | [animation-references](references/animation-references.md) and `references/frames/`                        |

## Workflow

1. Look at the closest reference frames in `references/frames/` (see [animation-references](references/animation-references.md)).
2. Use tokens only. All tokens live in `apps/console/src/styles/tokens.css` and are exposed to Tailwind in `apps/console/src/styles/globals.css`. Never hard-code a color, radius, shadow or duration in a component; add a token first if one is missing, and mark it _derived_ in [design-tokens](references/design-tokens.md).
3. Build with the customized shadcn/ui primitives in `apps/console/src/components/ui/`. Do not reintroduce shadcn defaults (large radii, `shadow-xs`, `h-9` controls, neutral grays).
4. Use the motion presets in `apps/console/src/shared/motion.ts`; respect `prefers-reduced-motion`.
5. Verify in the browser with Playwright (`bun run test:e2e` in `apps/console`) and walk the [quality-checklist](references/quality-checklist.md). Compare a screenshot side by side with a reference frame for anything new.

## Extracted vs derived

Every value in [design-tokens](references/design-tokens.md) is tagged:

- **extracted**: copied from the demos' own CSS custom properties, rules or scripts (`references/source/demo*.css.txt|.js.txt`).
- **derived**: not present in the reference; chosen to extend it to UI the demos do not show (sidebar, forms, data tables, dialogs). Derived values must be built from extracted ones (same hues, same alpha ladder) and say so.

Never relabel a derived value as extracted, and never invent a value and claim it came from the reference.

## Reference material

- `references/frames/demo{0..5}-t{ms}ms.jpg`: timestamped frames (0, 800, 1800, 3500, 6000 ms after scroll-in) of the six product demos, captured at 2x as JPEG q78. `frames/index.json` lists them with each demo's text.
- `references/screens/page-hero.jpg`: the page hero, for context only (shows demo 0 inside the marketing layout).
- `references/source/demo{0..5}.css.txt|.js.txt`: the demos' original CSS and animation scripts, stored as `.txt` so formatters and linters never rewrite them, the primary source of every extracted value.
- Recapture: `bun run capture:reference` in `apps/console` (script: `apps/console/scripts/capture-reference.ts`). It overwrites these files.

## Limitations of the inspection

- Only one page was inspected (2026-12-05). The demos are illustrations of the product, not the product itself; Lio's real application UI is not publicly accessible.
- The demos contain no sidebar, breadcrumbs, multi-column data tables with headers and sorting, form inputs, selects, dialogs, menus or toasts. Specs for those are **derived** (see [component-specs](references/component-specs.md)).
- The demos render glass panels (`backdrop-filter: blur(30px) saturate(180%)`) over photographs. The console has no photography, so the canvas color is derived and glass is reserved for overlays.
- The demos' font is "STK Bureau Sans", a commercial typeface (the page loads a trial build). We use Inter, the first fallback in the demos' own `--font` stack.
- No Lottie, Rive, video or canvas-keyframe assets exist; motion is CSS transitions, two to three CSS `@keyframes` per demo, and JavaScript timelines (`K.wait(ms)` sequences), all captured in `references/source/`.
- A cookie banner overlapped the demos; the capture script hides it with CSS without consenting.
- Computed styles were sampled through Playwright in a 1440x900 viewport. The demos scale their 'canvas' (`.cv`) by up to 1.6x to fit the iframe, so pixel sizes in screenshots are larger than the CSS values; the CSS values are authoritative.
