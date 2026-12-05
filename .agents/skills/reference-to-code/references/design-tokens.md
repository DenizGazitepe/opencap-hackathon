# Design tokens

Single source in code: `apps/console/src/styles/tokens.css` (CSS custom properties on `:root`), mapped to Tailwind utilities in `apps/console/src/styles/globals.css` (`@theme inline`). Motion numbers are mirrored in `apps/console/src/shared/motion.ts`.

Source column: **E** = extracted from `source/demo*.css.txt|.js.txt` (file named), **D** = derived (not in the reference; reasoning given).

## Color: ink (text and icons)

| Token        | Value                   | Src                     | Use                                    |
| ------------ | ----------------------- | ----------------------- | -------------------------------------- |
| `--ink`      | `rgba(255,255,255,.96)` | E (`--ink`, all demos)  | Primary text, values, titles           |
| `--ink-2`    | `rgba(255,255,255,.74)` | E (`--ink2`)            | Secondary text, amounts, header icons  |
| `--ink-3`    | `rgba(255,255,255,.52)` | E (`--ink3`)            | Labels, meta, column headers, eyebrows |
| `--ink-4`    | `rgba(255,255,255,.42)` | E (`.chip i` dot)       | Neutral status dot, disabled glyphs    |
| `--on-light` | `#0e0f11`               | E (`.btn` color, demo5) | Text on the white primary button       |

## Color: surfaces and lines

| Token             | Value                                                                                   | Src                                                                                | Use                                       |
| ----------------- | --------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- | ----------------------------------------- |
| `--canvas`        | `#101014`                                                                               | D: opaque version of the panel base `rgba(16,16,20,…)` (demo0-5 `.panel`/`.frame`) | App background                            |
| `--canvas-sunken` | `#0c0c0f`                                                                               | D: one step darker than `--canvas`                                                 | Sidebar background                        |
| `--surface`       | `rgba(255,255,255,.075)`                                                                | E (`--card`, `--sub`)                                                              | Cards, chips, inline callouts, input fill |
| `--surface-2`     | `rgba(255,255,255,.08)`                                                                 | E (`--fill`)                                                                       | Neutral tag fill, hover fill              |
| `--surface-3`     | `rgba(255,255,255,.12)`                                                                 | D: next step of the extracted alpha ladder (.075/.08/.12)                          | Pressed/selected fill                     |
| `--rule`          | `rgba(255,255,255,.12)`                                                                 | E (`--rule`)                                                                       | Dividers, table row lines, header borders |
| `--rule-strong`   | `rgba(255,255,255,.16)`                                                                 | E (`.panel` border)                                                                | Panel and overlay outer border            |
| `--rule-control`  | `rgba(255,255,255,.14)`                                                                 | E (`.ln i` empty box, demo3)                                                       | Input and checkbox outline                |
| `--glass`         | `linear-gradient(180deg,rgba(255,255,255,.13),rgba(255,255,255,.05)),rgba(16,16,20,.5)` | E (`.panel`)                                                                       | Overlays: dialogs, sheets, menus, toasts  |
| `--glass-blur`    | `blur(30px) saturate(180%)`                                                             | E (`.panel` backdrop-filter)                                                       | With `--glass` only                       |
| `--scrim`         | `rgba(0,0,0,.5)`                                                                        | D: the demos have no modal layer                                                   | Behind dialogs and sheets                 |

## Color: semantic

| Token          | Value                  | Src                                                                                                                         | Use                                                    |
| -------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| `--accent`     | `#4d84ff`              | E (`--accent`)                                                                                                              | Focus rings, running/active indicators, links on hover |
| `--blue`       | `#a3c0ff`              | E (`--blue`)                                                                                                                | Info/agent text, e-format dots, source links           |
| `--blue-bg`    | `rgba(77,132,255,.22)` | E (`--bluebg`)                                                                                                              | Info tag fill, "done" button state                     |
| `--row-active` | `rgba(77,132,255,.10)` | E (`.ln.hl`, demo3; `.fl.hl` uses .12)                                                                                      | Selected / focused table row                           |
| `--ok`         | `#7ee2a4`              | E (`--ok`)                                                                                                                  | Success text, connected, active                        |
| `--ok-bg`      | `rgba(48,209,88,.18)`  | E (`--okbg`)                                                                                                                | Success tag fill                                       |
| `--wait`       | `#ffd27a`              | E (`--wait`)                                                                                                                | Warning, pending, needs attention, rejected            |
| `--wait-bg`    | `rgba(255,184,64,.18)` | E (`--waitbg`)                                                                                                              | Warning tag fill                                       |
| `--danger`     | `#ff9b8f`              | D: the reference has no error/destructive color (rejections use `--wait`). Built to match `--ok`/`--wait` lightness on dark | Destructive actions, errors only                       |
| `--danger-bg`  | `rgba(255,99,82,.18)`  | D: same .18 alpha as `--ok-bg`/`--wait-bg`                                                                                  | Error tag fill                                         |

Glows used on highlight (E, demo0 `.card.h-*`): `inset 0 0 0 1px <color @.6-.75>, 0 0 26px -6px <color @.55-.7>`. Use only for a momentary "this just changed" highlight, never at rest.

## Typography

Font: `"Inter Variable", Inter, ui-sans-serif, system-ui, sans-serif`. The reference stack is `"STK Bureau Sans","Bureau Sans",Inter,…` (E); Bureau Sans is commercial, so we start at its first open fallback. Body settings (E, all demos): `font-feature-settings:"ss01","cv11"; letter-spacing:-.005em; -webkit-font-smoothing:antialiased`. Numbers: `font-variant-numeric: tabular-nums` (E, `.mono`).

| Token            | Size / weight / tracking       | Src                                  | Use                                         |
| ---------------- | ------------------------------ | ------------------------------------ | ------------------------------------------- |
| `--text-eyebrow` | 10px / 400 / `.04em` uppercase | E (`.sample`, `.rate .lb`)           | Section eyebrows, group labels              |
| `--text-2xs`     | 10.5px                         | E (`.hd`, `small`, `.fmts .lb`)      | Column headers, sub-lines, meta             |
| `--text-xs`      | 11px / 500 for tags            | E (`.tag`, `.chip`, `.dt`)           | Tags, chips, badges, hints                  |
| `--text-sm`      | 12px                           | E (`.row .nm`, `.fl`)                | Table cells, dense lists                    |
| `--text-base`    | 12.5px / 500 for headers       | E (`.ph`, `.ck`, `.ln .nm`, `.kv`)   | Body, panel headers, form text              |
| `--text-callout` | 11.5px                         | E (`.msg .q`, `.rate .rr`, `.kv .k`) | Callout text, key labels, empty-state hints |
| `--text-md`      | 14px / 500                     | E (`.h .ct`, `.sw`)                  | Card titles, dialog titles                  |
| `--text-lg`      | 17px / 500                     | E (`.h .hl`)                         | Page title (the largest heading in the app) |
| `--text-metric`  | 20px / 500 / `-.02em`          | E (`.amt .v`)                        | Key figures on detail pages                 |

No other heading sizes. No serif. No weights above 600 (600 only appears on the `!` glyph, E).

## Radius

| Token              | Value | Src                    | Use                                           |
| ------------------ | ----- | ---------------------- | --------------------------------------------- |
| `--radius-xs`      | 6px   | E (`.tag`, `.ln i`)    | Tags, badges, checkboxes, small icon buttons  |
| `--radius-sm`      | 8px   | E (`--r-sm`, `.chip`)  | Inputs, buttons (non-pill), chips, menu items |
| `--radius-callout` | 10px  | E (`.msg .q`, `.rate`) | Inline callouts inside a panel                |
| `--radius-md`      | 12px  | E (`--r-md`, `.card`)  | Cards, popovers, menus                        |
| `--radius-lg`      | 18px  | E (`--r-lg`, `.panel`) | Panels, dialogs, sheets                       |
| `--radius-pill`    | 999px | E (`.btn`, `.sw`)      | Primary button, segmented switch              |

## Shadow

| Token               | Value                                                                                                     | Src                                                                             |
| ------------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `--shadow-panel`    | `inset 0 1px 0 rgba(255,255,255,.22), 0 30px 70px -30px rgba(0,0,0,.6), 0 8px 20px -10px rgba(0,0,0,.35)` | E (`--shadow`)                                                                  |
| `--shadow-hairline` | `inset 0 0 0 1px rgba(255,255,255,.1)`                                                                    | E (`--shadow-sm`)                                                               |
| `--ring-focus`      | `0 0 0 1.5px var(--accent), 0 0 0 4px rgba(77,132,255,.18)`                                               | E (`.ck.run .st`, demo2; used there as the "in progress" ring)                  |
| `--ring-running`    | `inset 0 0 0 1.5px var(--accent), 0 0 0 4px rgba(77,132,255,.18)`                                         | E (`.ck.run .st`, demo2); the "syncing" pip, pulsed 700ms ease-in-out alternate |

Shadows are for floating layers only (dialogs, sheets, menus, toasts). Resting surfaces in the page use `--shadow-hairline` or a `--rule` border, never a drop shadow.

## Spacing and sizing

Extracted rhythms (px): gaps 4, 5, 6, 7, 8, 10; panel padding `12px 14px 11px` (header) and `0 14px` (rows); callout padding `8px 10px` / `9px 11px`.

| Token              | Value                                    | Src                                                                                           | Use                                            |
| ------------------ | ---------------------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| `--pad-x`          | 14px                                     | E (`.ph`, `.row`, `.ck`)                                                                      | Horizontal inset of panel content, table cells |
| `--h-tag`          | 20px                                     | E (`.tag`)                                                                                    | Tags, badges                                   |
| `--h-chip`         | 22px                                     | E (`.chip`)                                                                                   | Chips, small filter pills                      |
| `--h-control-sm`   | 26px                                     | E (`.btn`)                                                                                    | Compact buttons                                |
| `--h-control`      | 30px                                     | D: between `.btn` (26) and the 34px check row (`.ck`), keeps 13px text with 8px vertical room | Inputs, selects, default buttons               |
| `--h-row`          | 36px                                     | D: between `.ck` (34) and `.row.in` (42) for multi-column tables                              | Table body rows                                |
| `--h-header`       | 48px                                     | D: `.ph` height (12+~13+11 ≈ 37) scaled for an app bar with breadcrumbs and actions           | Top bar                                        |
| `--w-sidebar`      | 232px                                    | D                                                                                             | Expanded sidebar                               |
| `--w-sidebar-icon` | 52px                                     | D: 14px inset + 24px item + 14px                                                              | Collapsed sidebar                              |
| `--icon`           | 15px header / 13px inline / 11px in tags | E (`.ph>.ic`, `.ic`, `.tag .ic`)                                                              | Lucide icon sizes                              |

## Motion

See [motion-guidelines](motion-guidelines.md). Tokens: `--dur-press` 150ms, `--dur-fast` 200ms, `--dur-base` 250ms, `--dur-ui` 300ms, `--dur-reveal` 350ms, `--dur-row` 450ms, `--dur-slow` 600ms (all E); `--ease` = CSS `ease` (E, transitions declare no timing function), `--ease-out` = `ease-out` (E, `@keyframes env`), `--ease-in-out` (E, `pul`).

## Added during implementation

| Token                                                              | Value                                                        | Src                                           | Use                                                                 |
| ------------------------------------------------------------------ | ------------------------------------------------------------ | --------------------------------------------- | ------------------------------------------------------------------- |
| `--primary` / `--primary-hover`                                    | `#fff` / `rgba(255,255,255,.9)`                              | E (`.btn` background, demo5) / D hover        | Primary pill button, logo mark, switch thumb                        |
| `--on-accent`                                                      | `#fff`                                                       | D                                             | Glyphs on `--accent` fills (checked checkbox)                       |
| `--radius-dot`                                                     | 2px                                                          | E (`.chip i`)                                 | Chip status dot                                                     |
| `--radius-check`                                                   | 5px                                                          | D: 6px tag radius scaled to the 16px checkbox | Checkbox                                                            |
| `--shadow-control` / `--shadow-control-hover`                      | `inset 0 0 0 1px var(--rule-control)` / `var(--rule-strong)` | E (`.ln i` box)                               | Checkbox outline                                                    |
| `--icon-xs` / `--icon-sm` / `--icon`                               | 11 / 13 / 15px                                               | E (`.tag .ic`, `.ic`, `.ph>.ic`)              | Tailwind `size-icon-xs`, `size-icon-sm`, `size-icon`                |
| `--dur-pulse`                                                      | 700ms                                                        | E (`pul` .7s)                                 | `animate-pulse-soft` (skeleton), `animate-pulse-ring` (syncing pip) |
| `--w-content`, `--w-prose`, `--w-dialog`, `--w-sheet`, `--w-toast` | 1200px, 72ch, 480px, 440px, 340px                            | D                                             | Layout widths                                                       |
| `--dialog-top`, `--h-dialog-max`                                   | 14vh, 76vh                                                   | D                                             | Dialog position and height                                          |
| `--h-switch`, `--w-switch`                                         | 18px, 30px                                                   | D                                             | Switch track                                                        |

## Light theme

`:root[data-theme="light"]` in `tokens.css` overrides the color, glass and shadow tokens; sizes, type, radii and motion are shared. The reference has **no light product UI**, so every light value is **derived**:

- Ink: the dark ladder mirrored onto white, as black alphas of `#0e0f11` (the extracted `.btn` text color): .96 / .72 / .54 / .38.
- Surfaces and rules: black alphas a step lighter than the dark ladder (.03 / .05 / .08; rules .09 / .13 / .16) so hairlines stay visible on white.
- Primary: the white pill becomes a black pill (`--primary: #0e0f11`, `--on-primary: #fff`). Use `text-on-primary` on `bg-primary`, never `text-on-light`.
- Semantic colors keep their hues but are darkened to read on white (`--blue #2456d6`, `--ok #17803d`, `--wait #8f5600`, `--danger #c4321f`); their `-bg` tints keep the .13–.2 alphas.
- Glass and shadows: a near-opaque white glass and softer drop shadows.

Theme selection: `src/shared/theme.ts` (preference `system` | `light` | `dark`, saved as `localStorage["opencap:theme"]`; `system` follows `prefers-color-scheme`). An inline script in `index.html` applies it before first paint.
