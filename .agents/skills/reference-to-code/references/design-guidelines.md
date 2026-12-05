# Design guidelines

What the reference does, stated as rules for the console. Frames named here are in `frames/`.

## Character

- **Dark, quiet, precise.** Near-black ground, white ink at four opacity steps (.96 / .74 / .52 / .42), color used only to carry state. See every `frames/demo*` file.
- **Information first.** Each demo is one panel answering one question ("AP inbox", "Invoice · 3 lines"). The console's pages work the same way: one primary panel per page, no decorative widgets.
- **State is the only color.** Blue = agent/active/info, green = done/ok, amber = needs a human. There is no brand gradient, no colored icons at rest, no colored headings (`frames/demo1-t1800ms.jpg`, `frames/demo3-t3500ms.jpg`).

## Hierarchy

- Panel header: 15px icon in `--ink-2`, 12.5px/500 title, right-aligned tag (`frames/demo1-*`). Pages mirror this: page title 17px/500 with an optional count or status tag; actions on the right.
- Inside a row: primary text `--ink` at 12-12.5px, secondary line 10.5px `--ink-3` directly below (`.nm small`, `frames/demo3-*`). Amounts right-aligned, tabular, `--ink-2`.
- Column headers are 10.5px `--ink-3`, weight 400 or 500, never uppercase (`.hd`, demo3). Uppercase is reserved for 10px eyebrows with .04em tracking ("YOUR RATE AGREEMENT", `frames/demo4-t3500ms.jpg`).
- Only one 17px element per page. No hero headings.

## Density and spacing

- Compact: 34-42px rows, 20px tags, 22px chips, 14px horizontal inset. Prefer one level of grouping (panel → rows) over nested cards.
- Dividers are 1px `--rule`; dashed dividers (`1px dashed --rule`) separate checklist-like rows (`.ck`, `.kv`).
- Inner callouts (a message, a rate agreement) sit inside the panel with `--surface` fill, hairline inset shadow and 10px radius; they are the only nesting allowed.

## Borders, radii, shadows

- Panels: 18px radius, 1px `--rule-strong` border, inset top highlight. Cards: 12px. Controls: 8px. Tags: 6px. Primary button: pill.
- Drop shadows only on floating layers. Resting content is separated by hairlines and fills, not elevation.

## Navigation (derived)

The demos have no navigation. Apply the same language: sidebar on `--canvas-sunken`, items 12.5px `--ink-2` with 15px icons, active item `--surface-2` fill + `--ink` text (no colored bar, no accent background), group labels as 10px eyebrows. Breadcrumbs 12.5px: ancestors `--ink-3`, current `--ink`, separator `/` in `--ink-4` — the marketing page uses the same `PRODUCT / Invoice Agents` pattern (`screens/page-hero.jpg`).

## Data tables (derived from `.row`, `.ln`, `.fl`)

- Header row 10.5px `--ink-3`, bottom `--rule`. Body rows 36px, 12px text, `--rule` between rows, hover `--surface` fill, selected `--row-active`.
- First column carries a primary label plus optional 10.5px sub-line; status as a tag in the last data column; numbers right-aligned.
- No zebra striping, no vertical grid lines, no row shadows.

## Forms (derived)

- Label 11px/500 `--ink-2` above the control, 6px gap. Control 30px, `--surface` fill, 1px `--rule-control` border, 8px radius, 12.5px text. Focus: border `--accent` plus `--ring-focus`. Help text 10.5px `--ink-3`; errors 10.5px `--danger`.

## Avoid

Gradients (except the extracted glass on overlays), oversized headings, nested cards, radii above 18px (except the pill), decorative icons, colored icon tiles, KPI stat cards that do not drive an action, emoji, illustration placeholders, heavy drop shadows on resting surfaces.
