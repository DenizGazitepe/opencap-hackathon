# Motion guidelines

All numbers below are extracted from `source/demo*.css.txt` (transitions, `@keyframes`) and `source/demo*.js.txt` (`K.wait(ms)` timelines) unless marked D. Code presets: `apps/console/src/shared/motion.ts`; CSS tokens: `--dur-*`, `--ease*` in `tokens.css`.

## Principles

1. **Motion explains a state change.** In the demos every animation is a status moving forward: received → reading → read; check running → passed. Animate when data or state changes, not to decorate.
2. **Small distances, opacity first.** Entrances move 4-10px (`translateY(4px)` panel, `6px` message, `8px` rule card, `10px` card) while fading in. Nothing slides across the screen, nothing bounces, nothing rotates.
3. **CSS `ease` by default.** Transitions in the reference declare no timing function, so they use CSS `ease`. `ease-out` is used for one-shot keyframes (`env`, `ring`), `ease-in-out` alternating for the "running" pulse.
4. **Respect reduced motion.** The demo runtime checks `matchMedia("(prefers-reduced-motion: reduce)")` and renders the final state without playing (`K.run(play, still)`). The console does the same through Motion's `useReducedMotion` / `MotionConfig reducedMotion="user"` and a CSS media query that zeroes `--dur-*`.
5. **Pause when hidden.** Demo timelines stop while the iframe is off-screen or the tab is hidden (IntersectionObserver + `document.hidden`). Looping or polling animations in the console must do the same.

## Durations

| Token          | ms  | Reference use                                                                 | Console use                                   |
| -------------- | --- | ----------------------------------------------------------------------------- | --------------------------------------------- |
| `--dur-press`  | 150 | `.btn` transform on press (scale .94)                                         | Button press feedback                         |
| `--dur-fast`   | 200 | check-state background/box-shadow (`.ck .st`, `.ln i`)                        | Checkbox, switch, toggles                     |
| `--dur-base`   | 250 | tag background/color (`.tag`)                                                 | Status tag change, hover fills, sidebar width |
| `--dur-ui`     | 300 | panel fade (`.panel.fade`), row highlight background (`.ln`, `.fl`)           | Dialog/sheet/menu enter, row selection        |
| `--dur-reveal` | 350 | footer reveal (`.foot`), message in (`.msg`), log line in (`.lg`)             | Toasts, inline results, detail panels         |
| `--dur-row`    | 450 | row expand `max-height`+opacity (`.row`), gate (`.gate`), rule card (`.rule`) | Inserting a row, expanding a section          |
| `--dur-slow`   | 600 | outcome cards (`.card`)                                                       | Rare: a whole region switching state          |

Keyframes: `env` 1.1s ease-out (fly-out notification glyph), `ring` 1.2s ease-out ×2 (attention ring scale 1→1.3/1.8, opacity .9→0), `pul` .7s ease-in-out infinite alternate (running ring 4px→7px), `blink` .8s steps(1) (typing caret).

## Timeline patterns (from the demo scripts)

- **Initial delay** 900ms after the demo becomes visible (`K.run` → `await wait(900)`).
- **Row lifecycle** (demo1): insert → 40ms → expand row (450ms transition) → 600ms → status "Reading" → 900ms → "Read" ✓ → 700ms → next row. List keeps at most 6 rows.
- **Sequential checks** (demo2): fade panel out (320ms), swap content, fade in, 600ms; then per check: running ring 560ms → result → 240ms gap; 250ms → summary footer; hold 2600ms.
- **Ask and answer** (demo3, demo5): message in (350ms), answer after ~1.2-1.7s, hold 2.6-3.2s.
- **Stagger** for lists that appear together: 40-60ms per item (D, from the 40ms insert gap; keep total under 300ms).

These loops are marketing illustrations. In the console, use the _same durations and state sequence_ for real asynchronous work (e.g. a bundle sync: Queued → Syncing (accent pulse) → Synced ✓), never fake delays.

## Do

- Fade + 4px rise for overlays (300ms).
- Cross-fade status tags in place (250ms background/color).
- Highlight a just-updated row with `--row-active` for ~1.2s, then fade back (300ms).
- Use `layout` animations only for list insert/remove, 450ms max.

## Don't

- Springs with visible overshoot, bounces, parallax, page-level route transitions longer than 200ms, animated gradients, shimmer skeletons (use the 700ms opacity pulse), staggered entrance of whole pages on every navigation.
