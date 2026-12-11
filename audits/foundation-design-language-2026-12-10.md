# Foundation's design language: an audit (2026-12-10)

Read this before changing how Foundation looks, before writing jstack's design skill or Foundation's
adapter, or before putting design work on the plan board. It answers Josh's question: "I think we're
not in a bad place with the overall design of foundation, but it's required multiple hand smithing to
get it in the right place." What does the language consist of today, where does the code depart from
it, and which kinds of fault did he fix by hand that a rule, a token or a test would have caught.

Scope: `C:\Dev\Foundation` at commit `000981fa` (706 commits), read only. Nothing was run in it but
`git log` and searches. No server, no build, no browser: every claim about what a screen looks like
is inferred from the code and marked so.

How the numbers are labelled:

- **measured (script)**: from `foundation-design-language-data/measure.mjs`, run as
  `node measure.mjs C:/Dev/Foundation <outdir>`. It parses every declaration in the 72 `.css` files
  under `apps/client/src` and `packages/ui/src` (29,111 declarations, `tokens.css` counted apart)
  and scans the 254 `.tsx` files. Its output is `summary.txt` and the CSV files beside it.
- **measured (grep)**: a command written in `foundation-design-language-data/greps.txt` with its
  output.
- **measured (classification)**: the hand-smithing record in `corrections.csv`, 132 corrections
  sorted into classes by one reader from 545 non-merge commit subjects (and the bodies of about 55),
  Josh's quotes in `DESIGN.md` (where he is named 130 times), `SPEC.md`, `docs/plan.json` and the jstack design chapters,
  and the 15 evidence READMEs that name him. A judgement, so the class counts are soft by a few
  either way; see "How the record was read" at the end.
- **estimated**: a size or a saving I judged. Sizes: S is under a day, M is one to three days, L is
  about a week, for one builder with the gates.

## The answer in short

1. **The language is good and it is written down.** Paper, ink and one blue; colour means state;
   violet is an agent; glass floats, paper sits; physical, not decorative; chrome on call. The
   tokens are complete for colour, and the four themes (paper, day, night, room) work through them.
2. **The one family with a ratchet held. Every family without one drifted.** Colour has had a
   failing test since 2026-11-07 (`apps/client/test/design.test.ts`): 8 raw colours are left in
   component CSS (measured, script). Spacing, type size, radius, duration, z-index, ring weight and
   control height have no test, and 450 spacings are off the scale, 78 type sizes are off the scale
   (half sizes the contract forbids among them), there are 54 z-index values for a layer order the
   contract writes as a sentence, 18 button heights for two height tokens, and 46 ways of saying a
   thing is selected (all measured, script).
3. **The contract is a changelog.** `DESIGN.md` is 269 KB in 321 lines, one line 15,579 characters
   long; its components section has 148 rows, most a dated record of one review; Josh is named
   130 times, each quote in the row for the one surface it was said about (measured, grep). A rule he gives
   once ("one ring", "a slide, not a fade", "the same tightness as notes") stays in that row, and
   the next surface is built without it. That is the hand smithing.
4. **Most of his corrections fall into a few classes a machine can see.** Of 132 corrections:
   chrome drawn differently per primitive and placed loosely (26), clipped or covered things (19),
   selection drawn twice or too heavy or a pixel off (15), off-scale values (9), motion (9), menus
   (7), night or room missed (7), small targets (5), overlays hard to leave (4) (measured,
   classification). The rest (a missing job on a surface, decoration, physicality, handling) are
   critique and skill matters, not lint.
5. **What checks the language today is narrow and not automatic.** Two unit tests hold colour and
   contrast. Forty of the 90 e2e specs read computed styles and twelve hit-test with
   `elementFromPoint`, each written for one ask after Josh made it; no workflow runs them
   (measured, grep: no `e2e` or `playwright` in `.github/workflows`).

## Findings, in order of how much hand work each would remove

Each finding gives the evidence, the fix and its size. The saving is estimated from the corrections
each class drew and how much code the class touches.

### 1. Every primitive draws its own chrome, so chrome drifts and Josh realigns it surface by surface

Corrections it drew: chrome-drift 8, placement 12, chrome-on-call 6 (26 of 132; measured,
classification). Examples:

- `f7774eb0` (2026-12-09), the picture's first tray: "too large, keep it in the same tightness as
  notes … the icons are the wrong color as well, try to keep the UI unified".
- `DESIGN.md:119` (2026-12-05), the card chrome standard: "It should not push down the cad … let's
  set this as a standard".
- `cbb32774` (2026-11-17), "the localhost pill … to the right of settings. make it smaller";
  `c57e89ba` (2026-11-26), the bell "a bit floating"; `c15e07e5` (2026-12-09), all four section `+`
  buttons showed on any hover.

Evidence in the code (measured, script):

- 57 button-like class names (ending `btn`, `button` or `pill`) in 38 files; 100 button rules that
  declare a look, with 18 distinct heights (28 px ×9, 26 ×6, 24 ×6, 22 ×6, 30 ×4, 20 ×3, 36 ×2,
  and `calc()` heights scaled by four different local factors). The height tokens `--h-pill` and
  `--h-control` are named 27 and 10 times in all (`buttons.csv`, `token-use.csv`).
- The card standard's own numbers are not tokens: a 36 px bar, 30 px buttons, a 40 px formatting
  line, a 104 px tray, a 140 ms linger (`DESIGN.md:119`, Card chrome rules 2, 3 and 4). 140 ms is
  the commonest raw duration in the code (×29, `raw-duration.csv`, first at `App.css:2476`).
- 59 card, tile, sheet and panel rules draw a whole chrome (background, radius and a border or a
  shadow) in 41 different combinations (`card-chromes.csv`). `.table-card` takes `--line-strong`
  where `.frame-card` and `.map-card` take `--face-line` (`App.css`, from `49a522ab`).
- 15 menu class families in 9 CSS files (`sec-menu`, `context-menu`, `rich-more-menu`,
  `colhead-menu`, `chat-menu`, `vm-menu`, `text-fx-menu`, `top-more-menu`, `tab-new-menu`,
  `pane-more-menu`, `tab-more-menu` and four on `#/design`); `role="menu"` is declared in 8
  production components besides `components/ContextMenu.tsx` (measured, grep).
- The jstack adapter (`.claude/skills/jstack/design/project.md:5`) names the carrier as
  `--color-panel`; the tokens define `--color-carrier` for it (`tokens.css:59`), and the code uses
  `--carrier`/`--color-carrier` (19 uses) and `--color-panel` (210 uses) for different things.

Fix: make the chrome a component, not a pattern. One bar, one tray line and one icon button, in
`packages/ui` or `components/`, with tokens for their measures (`--h-bar-card: 36px`,
`--h-tray-line: 40px`, `--h-icon-btn: 30px` or the scale's own steps, `--dur-linger: 140ms`); every
primitive's chrome renders through them; one menu component (`ContextMenu` with `menuPages`) for
every `role="menu"`. Then a parity test: an e2e that puts one of each primitive on a board, brings
each one's chrome out, and asserts the bar and tray heights, button size and icon colour equal the
note's (the plan's `card-chrome-elsewhere` card asks for the look; this makes it a check).
Size: L (estimated). Saving: the largest class; every new primitive inherits instead of being
measured against the note by eye.

### 2. Things are clipped or covered, and nothing measures it before Josh looks

Corrections: clipped 11, layering 8 (19; measured, classification). Examples:

- `3633e2c8` / `DESIGN.md:205` (2026-12-09): "I actually can't interact with those buttons" (the
  council's buttons, covered); `panels.md:99`: "the profile image is clipped off".
- `097e83a2` (2026-11-21): `#/design` specimens "cropped"; `4e3cabb3` (2026-12-01): "menu items
  overflow".
- `97082cfa` (2026-11-16): the hover bar covered the content; `0b080b62` (2026-11-02): hover chrome
  dropped while the pointer crossed an 8 px gap.

Evidence: 12 of 90 e2e specs call `elementFromPoint`, each for its own surface (measured, grep).
z-index is a free number: 239 declarations, 54 distinct values, no token (adoption 0 of 232;
measured, script). Three unrelated layers share 900 (`backend/backend.css:114` `.gate-screen`,
`chat/bell.css:47` `.chat-bell-anchor`, `shell/shell.css:3826` `.login`), and two share 1000
(`shell/flow.css:12` `.port-card`, `components/text-view.css:145` `.text-fx-menu`). `DESIGN.md` §8
gives the order as a sentence of 25 layers. 54 `!important` (19 in `App.css`, 18 in `shell.css`) are
the trace of a later rule winning (`tables.md` rule 7).

Fix: (a) z-index tokens named for §8's layers (`--z-wires`, `--z-floor`, `--z-overlay`,
`--z-council`, `--z-cmdk`, `--z-toast`, `--z-signin`, `--z-update`, and a small local scale for
inside a card), with a ratchet test like the colour one that fails on a new raw z-index. (b) One
geometry e2e that walks `#/design` and a seeded board at 260, 400 and 560 px and at two zooms, and
for every visible `button`, `[role=button]`, `[role=menuitem]` and `input` asserts its box lies
inside its scroll container and the viewport, and that `elementFromPoint` at its centre is itself or
inside it. Size: M for both (estimated). Saving: 19 corrections, and the `!important` count starts to
fall.

### 3. What is picked has no single drawing, so it gets outlined twice, too thick or a pixel off

Corrections: double-outline 9, alignment 6 (15; measured, classification). Examples:

- `2a42224c` (2026-12-09): "I don't like the thick stroke around selecting things, I think it
  should be much more nuanced and light".
- `4143f8d0` (2026-12-09): "The selection of a row shouldn't be rounded, and I still see the line
  artifacts"; `DESIGN.md:115`: "the selection is off center of the cell".
- `316d429f`, `341d3109` (2026-12-09): the picture's ring, "too large of a stroke"; `2e8a7b61`
  (2026-12-07): the resize line "too strong … thinner".

Evidence (measured, script, `treat-selection.csv`, `treat-focus.csv`, `raw-shadow.csv`):

- The ring tokens made on 2026-12-09, `--ring-w` and `--ring-ink`, are named in 10 declarations.
  Selection states (`.is-selected`, `.is-picked`, `.is-on`, `.is-current`, `[aria-selected]` and
  the like) set an outline, border or shadow in 91 declarations with 46 distinct values in 30 files,
  at 1, 1.5, 2 and 3 px.
- The table's pick ring is 2 px (`App.css:3605` and `:3696`, `border: 2px solid var(--select)`);
  `tables.md` rule 6 and `taste.md` say 1 px.
- 263 of the 367 raw box-shadows are rings (every layer `0 0 0 Npx`): an edge drawn as a shadow, at
  twelve widths (1 px ×174, 2 ×45, 1.5 ×27, 3 ×12, 4 ×7, then 5, 6, 7, 8, 12, 1.25 and 2.5).
- Focus: the baseline in `tokens.css:309` (2 px `--color-pulse`, offset 2) is restated in 136
  component declarations; focus rings are drawn at 1 px 59 times, offsets at 2, 1, -1 and -2; 17
  focus rules set `outline: none`, 7 of them with no replacement in the same rule.
- At night `--color-pulse` is `#f2f2f2` and ink `--color-frost` is `#ededed` (RGB distance 8.7,
  `near-duplicate-colour-tokens.csv`): a selection ring at night is the colour of the ink, so weight
  is all that tells it from a stroke.

Fix: a ring family in `tokens.css` (`--ring-w`, `--ring-ink` for a pick; `--focus-w`,
`--focus-ink`, `--focus-offset` for the keyboard; `--adjust-line` already exists for a guide), one
primitive that draws a pick (`.f-picked` or a `::after` in the frame), and a lint test that fails on
any `outline`, `border` or ring-shadow in a selection or focus selector that does not name those
tokens. Then extend `apps/client/e2e/carrier.spec.ts` (or a new `picked.spec.ts`) to pick one of
each primitive, in day and night, and assert one ring, of `--ring-w`, within half a pixel of its
lines. Size: M (estimated).

### 4. The scales exist but nothing holds them, and the skill itself asks for sizes off them

Corrections: off-scale 9 (measured, classification), for example `49a522ab` (2026-12-08), "table
needs a little more definition … rounded corners" (and the radius then had to come off the row pick,
`4143f8d0`); `97082cfa` / `DESIGN.md:112`, scroll bars "basically 2px line".

Evidence (measured, script, `raw-by-file.csv` and the `raw-*.csv` files):

| Family | Named by token | Raw number | Off the scale | Worst files |
|---|---|---|---|---|
| Spacing (padding, margin, gap) | 2,421 | 794 | 450 (6 px ×134, 3 ×63, 10 ×53, 5 ×44, 7 ×31, 14 ×25) | `App.css` 106, `panels/live.css` 99, `shell/shell.css` 65 |
| Font size | 1,555 | 209 | 78 (10 px ×16, 18 ×11, 11.5 ×9, 13.5 ×8, 15 ×7, 12.5 ×6) | `App.css` 19, `live.css` 16, `shell.css` 16, `characters/agentpane.css` 10 |
| Radius | 964 | 36 | 40 values in 2, 4 and 1 px | `App.css` 15 |
| Box-shadow | 193 | 359 | 179 distinct values | `shell.css` 53, `App.css` 38, `chat/chat.css` 33 |
| Duration | 218 | 151 | 65 distinct values (140 ms ×29, 1.6 s ×17, 1.2 s ×14) | `App.css` 76, `shell.css` 29, `neuron/neuron.css` 24 |
| Easing | 4 tokens | 51 raw | `linear` ×32, `ease` ×11, `ease-in-out` ×6 | `App.css` 18 |
| z-index | 0 | 232 | 54 distinct values | `App.css` 61, `shell.css` 34 |
| Blur | `--glass-blur`, `-thin` | 21 | 8, 16, 22, 24, 10, 4, 3 px | `panels/plancard.css` 4 |

The contract's own primitive file breaks the scale it defines: `.f-pill` and `.f-tip` have `gap: 6px`
(`tokens.css:410`, `:479`), `.f-tip` `padding: 5px 8px` (`:481`), `.f-kbd` a 10 px font (`:468`).
And the jstack chapters ask for sizes the scale does not have: a region's title "the 15 px role"
(`panels.md:26`), figures "18 to 22" (`cards.md:139`), head buttons 24 px (`cards.md:140`), icons
"16 with 15" (`taste.md:42`). 6 px is the most common off-scale spacing by far, which says either
the scale is missing a step or a rule is missing (`taste.md`'s tell row "Paddings of 6, 10, 14
mixed" names it as a fault).

Fix: one ratchet test per family, shaped like `design.test.ts`: count today's raw values, set the
ceiling there, fail on any new one, lower the ceiling as files are cleaned. Decide the scale first:
either add the steps the work keeps reaching for (a 6 px space, a 15 or 18 px type role, a 2 px
radius for hairline pieces) or rule them out and say what to use instead; then make the skill's
numbers name tokens. Size: S for the tests and ceilings, M per large file cleaned (estimated). Saving:
off-scale corrections stop being found by eye; `App.css`, `live.css` and `shell.css` hold half of
every family.

### 5. The contract is a changelog, so a rule given once is not applied the next time

This finding drew no correction of its own; it is why the others recur. Evidence (measured, grep):

- `DESIGN.md` is 269 KB, 321 lines; line 163 is 15,579 characters, line 203 is 12,580, the card
  chrome standard (line 119) 8,994. §5 has 148 component rows; the same subject has several rows
  (Note twice, CAD card twice, the council three times, an agent's pane three times).
- The card chrome standard contradicts itself inside its row: rule 3 gives the tray a `--line-strong`
  edge, rule 11 (a later pass) says the bar and tray have "no border or hairline of their own"
  (`DESIGN.md:119`).
- §6's paragraph "Motion has an owner" is written twice (lines 269 and 271, identical). §3 Type
  opens with a paragraph about Full OS machines (line 59).
- 180 of 706 commits touched `DESIGN.md`; 28 touched `tokens.css`; 2 touched `design.test.ts`, both
  on 2026-11-07 (measured, grep). The rules grew in prose, 180 commits against 2 in the test that holds them.
- The adapter's rule for review (`project.md:50`) already says a rule Josh gives goes into DESIGN.md
  dated and quoted, and its general form into a jstack chapter. The general forms that exist
  (`taste.md`, `cards.md`, `tables.md`, `panels.md`, `sections.md`) were first committed on
  2026-12-06; every review before that day is only in the rows (measured, `git log -- .claude/skills/jstack/design`).

Fix: split `DESIGN.md` in two. The language (principles, the scales, the surfaces, the components
with their measures, the interaction rules, the checklist), short enough to read in one sitting,
with each rule once and each rule pointing at the token or test that holds it. And the record (every
dated row as it is now), kept as `docs/design-log.md` or in the evidence folders. Each row of the
record either names the rule it became or says why it stayed local. Size: M (estimated). Saving:
indirect but large; findings 1 to 4 recur because the general rule was never pulled out.

### 6. Motion: durations and easings by hand, and reduced motion leaves loops running

Corrections: motion 9 (measured, classification): `SPEC.md:1462` (2026-11-19), "it tries to
animate things between pane transitions which it doesn't need to do"; `DESIGN.md:119` (2026-12-05),
"I don't like the fade in of the options"; `DESIGN.md:119` (2026-12-09), the section menu "should
not animate … should already be there".

Evidence (measured, script):

- 65 distinct raw durations and 51 raw easings beside 5 duration and 4 easing tokens (above).
- The global reduced-motion block (`tokens.css:539`) sets every animation and transition to 1 ms but
  sets no iteration count. 80 CSS animations are `infinite` in 28 files; 47 are stopped by a
  reduced-motion rule naming their class, 33 are not (`infinite-animations-unanswered.csv`,
  including `tokens.css`'s own `.f-dot.is-live`, the agent's breathing dots in `shell/shell.css`,
  `shell/crew.css`, `rune/rune.css`). Under the global rule alone such an animation keeps cycling
  at 1 ms a cycle; on screen that is a phase that jumps every frame rather than a stop (inferred
  from the CSS, not seen in a browser).
- 86 script files animate (`requestAnimationFrame`, `motion/react`, `element.animate`); 15 of them
  name reduced motion themselves (`script-motion-without-reduce.txt`). `physics/spring.ts` settles
  springs at once and `<MotionConfig reducedMotion="user">` covers `motion/react`, so the count of
  real gaps is lower; which of the 71 loops run outside both is not measured.
- Fades: `opacity` is the fourth most common property a hover changes (×51 of 561; `treat-hover.csv`)
  although the card standard says chrome slides and never fades.

Fix: add `animation-iteration-count: 1 !important` to the global block (S). A duration and easing
ratchet with the others (finding 4), plus a `--dur-linger` token. In the skill: chrome slides from
its edge on `--dur-quick` and `--ease-out-soft`, never fades; a loop only while work runs, and every
loop is stopped under reduced motion; the motion owner rule (`rune/transitions.ts`) generalised:
"what changed because a hand moved it settles; everything else lands". Size: S (estimated).

### 7. Night and the room are checked by turning the orb, not by the specimen page

Corrections: night-missed 7 (measured, classification): `DESIGN.md:8` (2026-11-10), "should not use
the neon blues and greens"; `14bfb33b` (2026-11-18), "white on white"; `4540342d` (2026-11-19),
"still not white … the theme should have handled this".

Evidence:

- The theme engine is sound: only 10 component rules name `.is-night`, `.f-night` or `[data-theme]`
  (measured, script, `theme-specific-rules.csv`); colour flows through tokens.
- 10 of the 53 colour, shadow and glass tokens in the root block have no night value, among them all
  four shadows (`--shadow-sheet` is a dark `rgb(15 18 22 / 0.12)` on graphite at night;
  `--shadow-lift` carries a white 0.6 inset highlight into night) (measured, script). `critique.md`
  pass 12 already says shadows "usually do not" survive night.
- Night surfaces sit very close: `--color-void` `#0f0f10` and `--color-panel` `#131314` are 6.9
  apart in RGB, abyss and panel 6.9, `--color-dim` and `--color-moss` 10.4, ink and the accent 8.7
  (measured, script, `near-duplicate-colour-tokens.csv`). The contrast test checks text on surfaces,
  not one surface against the next, so a well or a tone step that vanishes at night passes.
- Only 3 of 30 specimen files draw a specimen in day and night side by side (`ThemeDemos.tsx`,
  `UsabilityDemo.tsx`, one place in `DesignPage.tsx`); the rest of the 62 `#/design` chapters show
  whatever the orb says (measured, grep for theme classes in `apps/client/src/design`).

Fix: a specimen frame on `#/design` that renders each chapter's specimen three times (`.f-day`,
`.f-night`, `.f-room` where it can open on Today), so one screenshot shows all three. A unit test of
surface steps: the luminance step between void, panel, raise and carrier at least a set minimum in
both themes. Night values for the shadow tokens (or a rule that night lifts by tone, not shadow).
Size: M (estimated).

### 8. Menus are many, and the page rule is not tested

Corrections: menu-length 7 (measured, classification): `DESIGN.md:133` (2026-12-09), "too large and
long … a page index below to swipe"; `eff22143` (2026-12-04), a note's menu "too long"; `SPEC.md:1263`
(2026-12-09), "doesn't need such long descriptions".

Evidence: `PAGE_ROWS = 7` and `menuPages` live in `components/menuLayout.ts:145` and `:160`, and
`apps/client/test/section-pick.test.ts:135` checks that the section menu's pages hold at most
`PAGE_ROWS` rows. That holds the menus built on `menuLayout`. But 8 production components declare
`role="menu"` outside `ContextMenu.tsx` (`chat/Message.tsx`, `RichText.tsx`,
`SectionStartPicker.tsx`, `SectionTools.tsx`, `TextView.tsx`, `shell/SidePane.tsx`, `TopBar.tsx`,
`TopMore.tsx`), and CSS has 15 menu families (finding 1); those are not held (measured, grep).

Fix: every menu through `ContextMenu` and `menuPages`; a test that a bar's menu and a paper's menu
share no row; a lint that `role="menu"` appears only in `ContextMenu.tsx` (or an allowlist with
reasons). Size: S to M (estimated).

### 9. Hit targets: one token for touch, nothing for the pointer

Corrections: small-target 5 (measured, classification): `de4bf4a2` (2026-11-16), a card's ✕ was 8 px
on screen at 30 % zoom, "I can't delete things"; `DESIGN.md:163` (2026-11-17), "buttons and
selectors should be much larger".

Evidence: `--touch-min` (44 px) and `--touch-gap` exist for coarse pointers, used 43 and 8 times;
all 76 `@media (pointer: coarse)` declarations are in one file (measured, script). For the mouse
there is no least size: 22 rules on pressable things declare a box under 24 × 24 px
(`small-targets.csv`), among them `.tab-close` 20 px (`shell/shell.css:326`), `.clip-x` 16 px
(`:1614`), `.cell-check` 16 px (`App.css:3867`), `.table-rules-swatch` 12 px
(`components/table-rules.css:79`), `.tl-playhead-knob` 9 px (`timeline/timeline.css:278`),
`.chat-people-chip button` 18 px (`chat/chat.css:2513`). Some may have a larger hit area by padding
or a pseudo-element; the script counts declared size only. On the canvas the size on screen is the
declared size times the zoom, which is what `de4bf4a2` fixed for one button.

Fix: `--hit-min: 24px` (WCAG 2.2 target size, minimum); a lint that a pressable selector declaring a
smaller box also declares a hit pad (`::after` inset to `--hit-min`); and in the geometry e2e
(finding 2) assert every visible control's hit box is at least `--hit-min` on screen, at the zooms
where the canvas shows controls. Size: S to M (estimated).

### 10. Names that are not tokens, and two names for one token

No correction of Josh's names this class (it is below what a look sees), but each one is a fault
waiting:

- `var(--font-mono)` is used 6 times and is not a token (the token is `--font-code`). Three uses have
  no fallback and sit inside the `font` shorthand (`panels/uploader.css:37`, `:218`,
  `shell/shell.css:4078`), which makes the whole declaration invalid at computed time, so those
  elements take their parent's font (inferred from the CSS rules for `var()`). `var(--text-18, 18px)`
  in `characters/council.css:17` names a size the scale does not have (measured, grep).
- An alias layer (`tokens.css:271`) keeps 17 older names, used 576 times beside the canonical
  ones: `--ink` 111 beside `--color-frost` 809, `--line` 65 beside `--color-line` 544, `--select` 49
  beside `--color-pulse` 535 (measured, script, `token-use.csv`). Two names mislead: `--accent` is
  ink (`--color-frost`), not the blue the contract calls the accent; `--pulse` is the ok green at
  35 %, while `--color-pulse` is the blue.
- Near-identical tokens (measured, script): `--color-pulse` and `--viz-1` are the same day colour;
  `--color-agent` and `--viz-4` the same night colour; `--color-panel` and `--color-carrier` are 6.0
  apart by day.
- Hover tints: four near-identical ink mixes (5, 6, 7, 8 % of `--color-frost`, 55 uses) plus
  `--color-pulse-dim`, `--color-raise` and `--color-panel` as hover fills (`treat-hover.csv`).

Fix: a test that every `var(--x)` in component CSS resolves to a token, a local property declared
in the same file, or one on a short list set from script; migrate the aliases and delete them; one
`--hover-tint` token. Size: S (estimated).

### 11. Small rules the checklist states and nothing checks

From `DESIGN.md` §9 and `critique.md` pass 13 (measured, script and grep):

- "Chrome buttons carry `data-tip` … not `title`": 332 `title=` in 97 files (237 outside
  `design/`), beside 536 `data-tip=`.
- "hover-only visuals sit in `@media (hover: hover)`": of 387 hover rules, 118 are gated.
- "no raw range input, native select": 35 native `<select>` in 24 files.
- Inline styles: 630 `style={…}` in 139 files, with 295 numeric sizes written in them; 175 inline
  styles are in `DesignPage.tsx`, so the specimen page is itself drawn partly off the tokens.

Fix: one lint test with an allowlist and a ceiling for each, as `design.test.ts` does for colour.
Size: S (estimated).

### 12. A whole job missing from a surface, decoration, physicality and handling

Corrections: missing-job 9, decoration 8, handling 8, physicality 3, feedback 3 (31; measured,
classification). Examples: `tables.md:6` / `e39777aa` (2026-12-09), "The Table needs more love …
sort functions, filter"; `SPEC.md:1576` (2026-12-06), "Tables are not-resizable on the grid";
`panels.md:4`, "what is this?" and "bad generic default image"; `53cb6627` (2026-11-17), "left mouse
is always grabs"; `9886333e` (2026-12-09), "stack to more physical as opposed to page".

These are not lint. They are caught by the critique (passes 14, 9 and 20 already exist) and by a
rule that names each kind's jobs before it is built: what a person expects from a table, a list, a
picture, a chat, a machine, written as a checklist the feature playbook reads. Size: S to write
(estimated); the saving depends on the critique being run on screenshots before Josh sees them.

### What already holds, and should stay

- Colour: `design.test.ts` (raw colours, ceiling 12, an allowlist with reasons; no `background`,
  `color` or `all` transitions). 8 raw colours left in CSS, 4 more in script (measured, script and
  the test's own list).
- Contrast: `usability.test.ts` (10 inks on 4 surfaces in day and night at 4.5:1, `--color-on-fill`
  on every fill, the room's dim at 70 % or more, the focus baseline's presence, `.f-pill`'s press and
  hover rules, springs under reduced motion).
- Scroll bars: one kind (`lib/scrollbars.ts`, `DESIGN.md:112`); 15 files touch scrollbars, 10 of them
  only to hide one (measured, script).
- Themes: `data-theme`, `.f-day/.f-night/.f-paper/.f-room`, `onLook`; component CSS names a theme in
  10 rules only.
- Wires: `shell/wireGeometry.ts` with `apps/client/test/wires.test.ts`, `neuron-roads.test.ts`,
  `wire-way.test.ts`; the routing rules are the most tested part of the language.
- Per-ask e2e specs: `card-chrome.spec.ts`, `carrier.spec.ts`, `section-lines.spec.ts`,
  `table-sheet.spec.ts`, `way-back.spec.ts`, `look.spec.ts`, `usability.spec.ts`. Each holds one
  review's numbers. They run by hand only.
- Overlays: `19d71ce4` (2026-12-09) made one way back for everything that covers the grid, held by
  `e2e/way-back.spec.ts`. The class drew 4 corrections and the fix is in; what is left is a list of
  overlays the spec walks, so a new overlay cannot be left off.

## The language as it stands today

An inventory, from `DESIGN.md`, `packages/ui/src/tokens.css`, `#/design`
(`apps/client/src/design/DesignPage.tsx`, 62 chapters) and the jstack chapters.

### Principles

Paper, ink, one blue. Colour means state (blue focus and the one forward action; green ok, amber
waiting, red broken; at night greys and white with yellow and orange for attention). Violet is an
agent, always. Data uses `--viz-1` to `--viz-8` in order. Glass floats, paper sits, the floor is the
paper. Night is deliberate (the orb). Physical, not decorative, a little, not a ton. Honest surfaces
(unknown, offline, stub). Panels adapt to their own width (260, 400, 560). Chrome on call. Delight is
earned (under 600 ms, after a real completion).

### Scales (tokens.css)

| Scale | Steps |
|---|---|
| Surfaces | void (page), abyss (sheets), panel (wells), raise (cards, controls), carrier (a card's chrome), carrier-grab (a rim being resized), carrier-faint (presenting) |
| Ink | frost (ink), mist (secondary), dim (tertiary), moss (eyebrows); on-fill; over-room and room-shade |
| Lines | line (14 %), line-strong (26 %), face-line (10 %), media-outline (pure black or white 10 %), adjust-line and adjust-line-through (guides) |
| Accent and state | pulse (blue by day, white at night), volt, pulse-dim; ok, warn, bad; agent, agent-dim; crew-0 to crew-5 (violets) |
| Data and wires | viz-1 to viz-8; wire (pulse), wire-formula (ok) |
| Type | Hanken Grotesk (sans), Lufga or Hanken (display), Cascadia Code (code), a monospace grid face; 11, 12, 13 (default), 14, 16, 20, 24, 32, and 40 for the Shiba's words; tracking caps 0.08em, eyebrow 0.22em; note scales 0.85, 1.4, 2, 3 |
| Space | 2, 4, 8, 12, 16, 24, 32 |
| Radius | paper 3, card 5, pane 8, pill 999 ("nothing in between") |
| Heights | pill 28, control 32, bar 48, ⌘K field 56 (no token); touch-min 44, touch-gap 8 |
| Shadows | sheet (resting), lift (held), glass, pane, pile (one card on another) |
| Glass | fill 72 %, strong 86 %, edge 14 %, blur 18 px with saturate 1.4, thin 1.5 px |
| Ring | ring-w 1 px, ring-ink pulse at 50 % (made 2026-12-09) |
| Motion | durations press 80, quick 160, pane 280, lift 350, rise 800 ms; easings out-soft, move, spring, settle; springs camera 170/26, pop 260/20, drag 550/38, soft 90/22, glide 120/24 (`physics/spring.ts`) |
| Night | `--night` over 1.4 s, `--night-hard` over 0.5 s, registered properties |

Not tokens though the contract uses them: the card bar 36 px, its buttons 30 px, the formatting
line 40 px, the file tray 104 px, the 140 ms linger, the 20 px wire bend, the 48 px straight lead,
the 40 px gap between apps, the layer order, the least hit size for a pointer.

### Surfaces and themes

The grid's paper (WebGL paper shader with a 28 px dot grid); sections (paper on the desk, a head
that is the carrier); cards (a white face on a grey carrier that shows only in use); the floor (top
bar, side menu, panes, all on the grid's own paper); glass for passing chrome (search pill, ⌘K,
presentation); the room (Today, a picture, where the floor goes clear and ink goes white). Themes:
paper, day, night, room, chosen by what is in focus and set by the shell; each also a class.

### Components (the shared ones)

- In `tokens.css`: `.f-eyebrow`, `.f-glass`, `.f-pill` (primary, accent, agent), `.f-kbd`, `.f-tip`,
  `.f-dot` (ok, warn, bad, agent, live), `.f-sr-only`, `.f-skip-link`, `.f-media-outline`, the
  theme classes.
- In the client: the card frame and its chrome (`components/ObjectFrame.tsx`, App.css "Card
  chrome": bar above, tray below, carrier, one ring, a slide), the right-click menu
  (`ContextMenu.tsx`, `menuLayout.ts`: pages of 7 rows with dots), the section head and foot
  (`SectionView.tsx`, `SectionTools.tsx`), the table and sheet (`TableView.tsx`,
  `sheets/SheetPage.tsx`, the one pick ring `.sel-ring`), wires and ports
  (`CardWiring.tsx`, `WireLayer.tsx`, `shell/wireGeometry.ts`), guides (`GridGutters.tsx`,
  `DockGuides.tsx`), the roll-over label (`shell/Tip.tsx`, `data-tip`), the way back
  (`BackToGrid.tsx`), the error card (`ErrorCard.tsx`), the stepper (`Stepper.tsx`), scroll bars
  (`lib/scrollbars.ts`).
- Everything else (148 rows in §5) is a surface with its own CSS file: 72 files, 49,732 lines;
  `shell/shell.css` 6,588, `App.css` 5,406, `panels/live.css` 3,432, `chat/chat.css` 3,099
  (measured, `wc -l`).

### Interaction rules

- Card chrome (`DESIGN.md:119`, fifteen rules): nothing in a card moves for its chrome; above is
  what you do to the card, below what you do with what it holds; a slide, not a fade; one ring; no
  gap between card and chrome; a tray action is an icon, a name and a line; the chrome is a carrier;
  a primitive's features are in its tray, never its face.
- Sections: tools behind the menu until pressed, pushing out within the section's own bounds; tools
  of different kinds in separate groups; what runs in it in a foot bar; archive before delete;
  organised or free-floating cards, a card unlocked to float.
- What is picked: outlines only itself; one ring, drawn once, on the lines, square on square cells,
  flush at the edge; the same ring on every primitive.
- Menus: about where they were opened (a bar's menu about the thing, the paper's about what can go
  there); one page of about seven rows with dots; never scrolls.
- Overlays: say how to leave in words (one Back to the grid pill), Esc leaves the top one, the camera,
  selection and keyboard come back as they were.
- Guides: a 1.5 px hairline, whole, dashed and lighter across a surface, only where and when a drop
  would act.
- Wires: roads, not strings (0°, 45°, 90°, 20 px bends, 48 px leads); colour is kind, dash is route;
  under the sections at rest; one road system.
- Motion has an owner: another board lands, the floor lands, a hand's own act settles, a change of
  look eases, everything else lands; the camera is never a scene.
- Hover chrome is reachable (bridged, lingers a beat); hover-only visuals gated on `(hover: hover)`;
  presses scale 3 %, never on `:disabled`; prose stays selectable.

## For the lead

### Rules general enough for jstack's core design skill

1. **A rule a reviewer gives once is pulled out the same day.** Its general form goes in the chapter
   for that kind of surface and its check (a token, a test or a critique pass) in the same change;
   the dated row only records it. A contract that grows as a log stops being read.
2. **Every family of value has a ratchet, not only colour.** Spacing, type size, radius, shadow,
   blur, duration, easing, z-index, ring weight and control height each get a token scale and a test
   that fails on a new raw value, with a ceiling that only goes down.
3. **The layer order is tokens.** Name the layers once (`--z-<layer>`), in the contract's order; a
   raw z-index is a lint failure.
4. **One drawing for what is picked and one for keyboard focus.** Each is a token family and one
   primitive; a component never draws its own ring, and no thing wears both at once.
5. **Chrome is a component.** A new primitive takes the shared bar, tray line, icon button and menu;
   "the same as the reference card" is a test, not a look.
6. **Every pressable thing is at least 24 px on screen** (WCAG 2.2 target size, minimum), at every
   zoom the canvas shows it, by a hit pad where the drawing is smaller.
7. **Geometry is checked by machine before a person looks**: every control inside its container
   and the viewport, and on top at its own centre, at the narrow widths and the zooms.
8. **The skill's numbers are the scale's numbers.** A chapter that says "15 px" or "18 to 22" either
   names a token or adds the step to the scale in the same change.
9. **Reduced motion stops loops.** The global rule sets an iteration count as well as a duration; a
   loop that is the only sign of work keeps a still mark instead.
10. **Every theme is seen at once.** A specimen renders in each theme it can be in, side by side; a
    tone step between surfaces has a least size in every theme, tested.
11. **A name in `var()` is a token or local.** Aliases are migrated and removed; a name that
    resolves to nothing fails a test.
12. **Each kind of surface has its job list** (a table: enter, sort, filter, total, refer; a list:
    all of it, in order; a picture: fit, crop, stack), read before it is built and walked in the
    critique.

### Rules for Foundation's adapter (`projects/foundation.md` and its chapters)

1. The carrier is `--color-carrier` (`--carrier`), not `--color-panel`; correct `project.md:5`.
2. The card chrome measures become tokens and the adapter names them: bar 36, bar buttons 30, the
   formatting line 40, the file tray 104, the linger 140 ms.
3. The table's pick ring is the one ring: either `--ring-w` everywhere or the adapter says why a
   sheet's ring is 2 px; today `tables.md` and `App.css:3605` disagree.
4. §8's layer order as `--z-*` tokens, in `tokens.css`, shown on `#/design` as a stack.
5. The gates for any look change: `npm test` (with the new ratchets), the geometry and pick e2e
   specs, and `#/design` in day, night and room side by side.
6. Every `role="menu"` goes through `ContextMenu` and `menuPages`, where `PAGE_ROWS` is already tested (`section-pick.test.ts`).
7. `DESIGN.md` is the language; the dated rows move to a design log, each naming the rule it became.
8. `--font-mono` is `--font-code`; `--accent` and `--pulse` (the aliases) are removed before they
   are used again in their misleading sense.

### Cards for Foundation's plan board (largest saving first)

1. **One chrome for every primitive: bar, tray line, icon button and menu as components.**
   Every card renders its chrome through shared parts with tokens for 36, 30, 40, 104 px and 140 ms;
   an e2e holds each primitive's bar and tray to the note's measures in day and night.
2. **A geometry check over #/design and a seeded board.** Every visible control lies inside its
   container and the viewport and is on top at its centre, at 260, 400, 560 px and two zooms; z-index
   becomes `--z-*` tokens with a ratchet.
3. **One ring for what is picked and one for focus.** Ring and focus token families, one primitive
   that draws each, a lint on selection and focus selectors, and a pick spec that picks every
   primitive and measures one ring within half a pixel.
4. **Ratchets for spacing, type, radius, shadow, duration and easing.** Ceilings at today's counts
   (450 off-scale spacings, 78 type sizes, 36 radii, 359 shadows, 151 durations, 51 easings), the
   scale decided for 6 px and 15 or 18 px, then `App.css`, `live.css` and `shell.css` cleaned first.
5. **DESIGN.md split: the language and the log.** A short contract with each rule once, pointing at
   its token or test; the dated rows kept as a log, each naming the rule it became.
6. **Reduced motion stops every loop.** An iteration count in the global block, the 33 unanswered
   infinite animations checked, and a duration and easing ratchet with `--dur-linger`.
7. **#/design shows each specimen in day, night and room side by side.** A specimen frame for all
   62 chapters, a surface-step test for night, and night values for the four shadow tokens.
8. **Every menu through ContextMenu.** The 8 other `role="menu"` components moved onto it, so the
   page rule already tested for the section menu holds them; a test that a bar's menu and a paper's share no row.
9. **A least hit size for the pointer.** `--hit-min: 24px`, a hit pad on the 22 small controls, and
   the geometry spec measuring hit boxes on screen at the canvas's zooms.
10. **Token names that resolve, and the aliases gone.** A test that every `var()` resolves; fix the
    three `--font-mono` fonts that fall back to their parent; migrate the 576 alias uses.
11. **The checklist's small rules as one lint.** `title=` to `data-tip`, hover gated on
    `(hover: hover)`, no native `<select>` in chrome, no new inline numeric styles, each with a
    ceiling.
12. **Run the design e2e in CI.** The look specs (chrome, carrier, lines, table, way back, the new
    geometry and pick specs) on a workflow, not only by hand.

## How the record was read

The hand-smithing record (`corrections.csv`) was built by one reader: every non-merge, non-sync
commit subject (545), the bodies of about 55 likely ones, a grep of the bodies for Josh's name, a
scripted pull of `Josh: "…"` and "The owner, …" quotes from `DESIGN.md`, `SPEC.md` and the jstack
chapters, a regex over `docs/plan.json` card bodies, and the evidence READMEs that name him. About
105 distinct commits were judged design corrections; the heaviest period was 2026-12-04 to
2026-12-09, with 25 corrections from the review of 2026-12-09 alone, and a smaller peak on 2026-11-16
and 11-17. It may count too high where an agent made a fix on its own (the colour pass, the usability
pass) and too low where a fix is buried in the body of a large commit (`a67feb7b`, `356d5396`). Class
boundaries are judgements: stroke weight is counted with double outlines, and placement, handling,
feedback, physicality and chrome-on-call were split out as classes of their own.

The script's heuristics: "selection" means a selector naming a picked, current, on or chosen state;
"pressable" means the last part of a selector names a button, close, toggle, handle, check, radio,
swatch, pin, nub, knob or the like (dots, glyphs, svgs and spinners left out); a hit box enlarged by
padding or a pseudo-element is not seen; DESIGN.md's rows are counted by lines that start `| **`.
