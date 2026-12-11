# MetalForm's design: palette, cards, the floor, panels and passes

Read this with the core's `design/taste.md` and the chapter for the surface whenever the work draws
something in MetalForm: a view, a card, a thread, a chart, a panel, a 3D view. MetalForm shows real
fabrication work: DXFs, folded brackets, circuit boards, wiring looms, printed plates, sheets,
remnants and shop machines. The interface is a twin of the thing, not a form about it.
`docs/DESIGN.md` (§0 and ADR-031) outranks this chapter.

## The contract

`docs/DESIGN.md`, `docs/SPEC.md` §5, `docs/TWIN_SPEC.md`, and `lib/design-language.ts`. New
primitives go in `components/ui/` and `app/globals.css`, appear on `/design`
(`app/(site)/design/page.tsx`) first, then in screens. Reuse a `components/ui/` primitive before
adding one.

## The palette: Graphite by day, Obsidian by night (`app/globals.css`)

- Grounds: `--color-void` (`#f3f4f6` / `#0f1012`), `--color-abyss` (`#fcfcfd` / `#16171a`),
  `--color-panel` (`#e9ebee` / `#1e2024`), `--color-raise` (`#ffffff` / `#24262b`).
- Ink: `--color-frost` (`#141518` / `#f0f2f5`), `--color-mist` (`#4b5059` / `#9ea4b0`),
  `--color-dim` (`#666c78` / `#848b99`).
- Accent and states: `--color-pulse` (`#2558c4` / `#60a5fa`) for action and selection,
  `--color-ok` (good, a remnant), `--color-warn` (waiting, low, setup), `--color-bad` (fault,
  shortage), and the content colours `--color-kerf` and `--color-mask`.
- Hairlines: `--color-line` and `--color-line-strong`.
- Mix with `color-mix()`; never a raw hex or `rgba()` in a component (`tests/theme-tokens.test.ts`).
- Type: Lufga headings, Hanken Grotesk body, tabular numerals (`.figure`).

## Taste, as it reads here

1. **The object leads.** A card stands for an object you could pick up. Everything else sits
   directly on the page as panels, readouts and lanes parted by 1 px hairlines.
2. **Physical, not decorative.** Objects lift 4 px and tilt slightly (2.5° at most) under a pointer
   through the shared springs (`lib/motion.ts`), and sink 80 ms when pressed. Physicality lives in
   response and structure, never in idle pulsing, shimmer or ornamental borders.
3. **A factory, not a diagram.** Production, the facility and the thread show real work flowing
   through real bays, sheets and routes.
4. **Quiet at rest, alive in use.** Nothing moves until work happens or a hand acts.
5. **Thoughtful detail over effect.** Equal 4 px-grid insets, tabular numerals, one accent.
6. **Honest surfaces.** Every live number states its source (`machine · sensor · operator · model ·
   demo`) and age (`SPEC.md` §5.10). Estimates say Estimate; stubs say they are stubs.

## Cards are only for objects you could pick up

ADR-031: a job, a production item, a machine, a printer, a camera, a design, a file, a remnant, a
service, a payment, or a thread step. Everything else uses flat panels (`.panel`, `.dash-card`) and
readouts (`.readouts`).

- **Object card (`.obj-card`):** a `1px solid var(--color-line)` hairline, the `var(--color-raise)`
  surface, padding on the 4 px grid (12 or 16 px). No side stripe, no thick state outline.
- **Selected or current:** the border steps to `--color-pulse` (1 px) with a faint
  `--color-pulse-dim` wash or a crisp 1 px ring, never a 3 px border.
- **Four lines:** an optional glyph or thumbnail on the left, a one-line title, one line of spec or
  counts with tabular units, and a quiet foot (time or source, and chips).
- **No box inside a box:** never an `.obj-card` inside another, never a `.dash-card` wrapped in a
  bordered box.

## The floor: 3D twin and spatial views

- **Never take the scroll.** Every 3D canvas, SVG drawing or panning thread (`ZoomPan`, `Viewer3D`,
  `Facility3D`, `JobThread`) lets the plain vertical wheel scroll the page. Zoom needs ⌥, Ctrl or ⌘
  with the wheel, or a pinch (`isZoomWheel`, `lib/zoom.ts`), and shows `<ZoomHint />`. Use
  `ZoomPan` for flat diagrams and `Viewer3D` for 3D.
- **Bright, not dark, by default.** Day Graphite ground, Night Obsidian one click away (the
  `DayNight` toggle). 3D scenes read `--night` and the `--color-*` tokens, so day and night stay
  coherent.
- **Every machine state shows its source and age:** `machine` (heard), `sensor`, `operator`
  (tapped), `model` (from the queue) or `demo` (`SOURCE_META` in `lib/twin/types.ts`).
- **Real work on the machine.** Lasers trace `prepareLaser`'s cut order; brakes fold `planBends`
  flanges; printers grow their plate; Forecast plots real queue items and setup changeovers.
- **Reduced motion:** no idle animation; camera and tab changes are instant.

## Panels, readouts and working screens

- **One frame, a few regions.** A desk or member screen has clear regions parted by 1 px hairlines
  (`.panel`, `.dash-card`, `.readouts`, `.lanes`), on one column grid.
- **Group by nearness, not boxes.** Related items 4 to 8 px apart; groups 16 to 24 px apart.
- **One reading order.** Top left names the object and its count (`<h1>` and `<FirstRunAgain />`);
  then the summary readouts (`.readouts`); then the primary work (`MachineAtWork`, `JobThread`,
  `ForecastPanel`, `StockConsole`); then secondary rows.
- **Situated inspectors and drawers.** An inspector (a picked thread node, the cut-sheet logger)
  opens inline beneath or beside the work with a hairline rule, never floating unanchored over
  unrelated text.
- **Tabular numbers and units.** Every metric, duration, gram count, dimension and dollar amount
  uses `.figure` (`font-variant-numeric: tabular-nums`).
- **Explanations read once:** `<FirstRun>` and `<FirstRunAgain>`, not permanent paragraphs under
  headings.
- **Narrow widths:** every control row wraps cleanly or stacks at 390 px with no horizontal page
  overflow and touch targets of 44 px or more on coarse pointers.

## The passes, as they read here

Run the core's critique passes on real Chromium screenshots in Day and Night at 1280 px and 390 px,
never on code alone, with these readings:

1. **One second.** Did the real fabrication object lead (the thread, the forecast timeline, the
   stock rack, the machine), or did chrome?
2. **Squint.** Clear steps between the ground (`--color-void`), raised surfaces (`--color-abyss`,
   `--color-raise`) and dark figures (`--color-frost`).
3. **Outlines.** No border thicker than 1 px except focus rings; no side stripes; no boxes inside
   boxes.
4. **Edges and grid.** Left edges align; container padding is a multiple of 4 px.
5. **Type.** Figures stand out as content (`font-semibold tabular-nums`); labels stay muted
   (`--color-dim`, `--color-mist`) and pass AA (4.5:1).
6. **Colour.** Every hue carries its meaning (above), readable in Day and Night.
7. **Overflow and scroll.** No horizontal page overflow at 390 or 1280 px; no text on text
   (`e2e/layout.spec.ts`); vertical page scroll never taken by a horizontal or 3D canvas.
8. **Honesty.** Every live number says its source. No made-up data passing as live telemetry.

## Tells, here

Thick borders (more than 1 px) or coloured side stripes on cards; boxes inside boxes (panels take a
hairline above, never rounded borders wrapping sub-panels); labels and figures in the same weight
and size (figures large, tabular and dark in `--color-frost`, labels small and muted in
`--color-dim`); raw hex or `rgba()` in components; decorative banners or invented placeholder
numbers.

## Gates and evidence

`npm test` (with `tests/theme-tokens.test.ts` and `tests/ui-usability.test.ts`),
`npx playwright test e2e/layout.spec.ts` (`lib/layout-audit.ts` at 1280, 900 and 390 px), hit
targets 24 px or more on a desktop and 44 on touch, text contrast AA, no horizontal overflow. Test
the keyboard, focus rings, reduced motion and live state updates. Evidence in
`docs/evidence/<yyyy-mm-dd>_<slice>/` with Day and Night screenshots and a `README.md`.
