# HomeForm's design: the language in numbers, the passes, the traps and the seats

Read this with the core's `playbooks/design.md` whenever the work changes what a person sees in
HomeForm: a view, a card family, the rail, the corner, the Home Assistant pane, type, space, colour
or interaction. The data and the behaviour stay; the surface gets easier to read and to use, and
the design language gets one rule stronger. A change in what the app does is a `feature` that uses
this for its look. A bug found on the way becomes a line in `docs/BACKLOG.md`.

Ported from Vision's design playbook and held to HomeForm's rules. Order of authority: the
`AGENTS.md` invariants, then `docs/DESIGN.md`, then the design board (`apps/homeform/src/design`),
then a view. A lower level never overrides a higher one; a view that needs something the language
lacks changes the language first.

## The language, in numbers

Check every pass against these.

| Area | The rule (source) |
|---|---|
| Type | Six sizes: `--hf-t-label` 10 mono caps, `small` 11, `meta` 12, `body` 13, `lead` 15, `head` 19; figures and titles 22 px and up, thin, in `--hf-font-figure` (ADR-024; `test/type-scale.test.ts`). View and room headings are the editorial serif `--hf-font-editorial` |
| Space | The spacing scale `--hf-sp-*` (4 px steps: 4, 8, 12, 16, 20, 24, 32, 48). A padding, gap or margin is a step, never 7, 10, 14 or 18 px. Space inside a thing is smaller than the space around it |
| Radii | Four roles: paper 4, pane 14, card 26, pill 999; an inner corner is `calc(role - padding)` (ADR-025) |
| Colour | One accent (`--color-pulse`) for action and the chosen thing; state colours only for state; no raw colours outside `theme.css` (`tools/lint-colours.mjs`) |
| Surface | Gallery white page (`--color-void` #ffffff); cards rest on `--hf-card-back` #f5f5f4 with the quiet `--hf-shadow-card` lift, and sheets and dialogs are white (Minimalist Physicality, 2026-12-08). Colour fills a card only when its device is on. No card inside a card (Josh, ADR-034) |
| Glass | Only over imagery, canvases, the twin or video, or as the hover round behind a bare control. One blur per region; the blur never animates (ADR-026; `test/glass.test.ts`) |
| Liquid | The liquid round is one recipe (`--hf-liquid-*`), used the same way by every bare icon control: at rest nothing behind the icon, on hover a round rises, on press it sinks. Its round is never tighter than 6 px around the glyph. A control that has it in one view has it in all of them |
| Chosen | In a segment or chip group the chosen item is the ink fill (`.seg`'s look), everywhere; never an accent outline beside an ink fill. A picker (`Chooser`) at rest reads like a chip and shows its value. One primary button (`paper-btn is-primary`) per surface |
| Motion | Springs from `@pacific/ui/motion`, writing to styles; hover lifts, press sinks; nothing moves on its own; reduced motion honoured |
| Night | White ink on neutral grey; bright colour only for devices and status (ADR-034) |

## How each step runs here

1. **Fence the surface.** One view, one card family, the rail, the corner, or the HA pane, named
   with its files and the `DESIGN.md` sections that govern it. Say which level the change starts
   at: a rule, a token, a primitive (`packages/home-ui`), a pattern, or a view. Prefer the highest
   level that fixes it: three views with the same fault are one token or one primitive. Before
   fencing a view, follow its toolbar and row-action imports to the component and CSS that actually
   render them (Timeline's filters live in `EventTable.tsx`, the Hub's finder buttons in
   `BrandFinder.tsx`); fence those files, not only the view.
2. **Picture it before touching it.** The native window on the sandbox hub, never the house:

   ```
   HOMEFORM_CDP=<cdp> HOMEFORM_VITE=<vite> node tools/design/views-shot.mjs <dir>/before --views a,b --widths 1440,1024 --times 13,23
   ```

   It captures by day and by night, blurs camera frames, and writes `measure.json` (rail width and
   padding, card padding and fill against the page, the type sizes in use). The browser edition has
   no hub; use it only for `/design`. A surface with no way to be captured gets a board section
   first.
3. **Inventory the jobs.** What a person comes here to do, most frequent first, and the one question
   the surface answers (Now: "what in the house needs me?"; a light card: "is it on, and how
   bright?"). Everything either answers it, serves a listed job, or goes.
4. **Look, pass by pass,** on the pictures, never on the code. Write each finding as one line:
   where, what is wrong, which rule.
   - **One second.** Glance away. One thing should have been seen.
   - **Squint.** Two or three masses with clear size steps; by day the cards must read as objects on
     the page, not as a grey wash.
   - **Edges.** Count the left x positions of blocks: two or three, reused on purpose.
   - **Space.** Measure padding against the scale. Related things close, unrelated far. Count the px
     between a control's glyph and the edge of its hover round, and between the rail's icons and the
     rail's edges. Cramped is a finding.
   - **Type.** Only the six sizes; a clear step between a value and its caption; mono only for
     labels; no orphan word on a title's last line.
   - **Colour.** One accent. By day, a card's fill differs from the page by a visible step
     (`measure.json` reports both). Night: no navy, no neon.
   - **Interaction.** Hover, press and focus on every control of the surface: the same lift, the
     same round, the same ring. A control styled differently from its siblings is a finding.
   - **Consistency.** The same thing drawn the same way across views (a section title, a pill, an
     icon button, an empty state). Grep for the class; if a view rolls its own, that is a finding.
   - **Words.** Plain and literal; a button says what it does. A section title is a short noun
     phrase ("Lights, plugs and cameras"), because it is set in tracked capitals; a sentence goes in
     the lede under it.
   - **Narrow** (1024 and the phone posture): secondary groups get their own row; nothing spills.
   - **States.** Empty, loading (the `.blocked` sheen, never a spinner), error, offline, stub (says
     it is a stub).
   - **HA pane.** `fork/frontend/homeform-skin.css` maps Home Assistant's variables to the same
     tokens: the same paper, ink, accent, radii and type. HA should read as a HomeForm room, not a
     different app. Picture it with `node tools/design/ha-skin-shot.mjs <dir>` (the sandbox's HA
     pages with the skin injected, day and night; read-only).
5. **Score it,** 1 to 10 each, nine scores: answers its question, hierarchy, alignment, space, type,
   colour, interaction, consistency, states. A spill, a cut-off value or a dead control caps every
   score at {{first_minute_cap}} until it is fixed. Scores go in the evidence README as the "before".
6. **Fix in order.** What breaks use first, then hierarchy and space, then type and colour, then
   interaction polish. Subtract before adding. A fix that repeats in three views is a token, a
   primitive or a `DESIGN.md` rule in the same commit; a new primitive goes on the board first.
   Never edit `vendor/pacific` (upstream to Vision through the backlog).
7. **Picture it again and compare.** The same command into `<dir>/after`. Read before and after side
   by side, score again. A change that raises no score and removes no finding is reverted. Stop when
   two passes in a row find nothing a person would notice. After a calming pass, check every view's
   primary action kept its weight: removing a showy effect (a metaball) can leave the one main
   button as a bare link beside a pill. The main action is `paper-btn is-primary`, once per surface.
8. **Gates.** `npm run typecheck && npm run lint && npm test`. Say what was checked natively and
   what was not.
9. **Record it.** `docs/evidence/<yyyy-mm-dd>_<slice>/` with before, after, `measure.json` and a
   README with the scores; the changelog entry; `DESIGN.md` (and the table above, in the jstack
   source) when a rule changed. Then improve this chapter: a finding that a pass caught late, or a
   seat got wrong, becomes a line here (in `projects/homeform/design.md` in the source) so the next
   pass catches it first.

## CSS traps in this repository

Each cost a seat time once.

- `--shadow-sheet` is composed into rings (`0 0 0 1px …, var(--shadow-sheet)`): flat is
  `0 0 0 0 transparent`, never `none`, which voids the whole declaration.
- Cards are moved by JS springs writing inline `transform` (PhysicalCard, LightCard, MediaCard,
  PerspectiveCard): CSS hover and press use the independent `translate` and `scale` properties.
- An inner corner `calc(var(--hf-r-*) - Npx)` keeps a literal px operand (`surface-tokens`).
- Pacific cards have `border: 0`, so a hover `border-color` does nothing until a rest border is set.
- Theme pictures come from `previewSky(h, 0)` (`/src/sky/clock.ts`); setting `--night` alone leaves
  the derived tokens on the live clock and mixes day floors with night chrome.
- The floor shaders (`PaperFloor.tsx`, `TopoFloor.tsx`) paint their own day page: a page token
  change is also a shader constant change, or the floor and the cards disagree.
- A padded `height: 100%` child inside a fixed-height `overflow: hidden` card needs
  `box-sizing: border-box`, or its padding clips the card's bottom; `grid-row` does nothing inside a
  flex column.
- A disclosure is `.hf-disclosure` (quiet meta text, the house chevron), never the browser's
  triangle; a row of page tabs that can overflow fades under its neighbours, never cuts a word.

## Design seats: other models in the loop

The lead runs the design playbook and owns every merge. Seats are other models given one fenced
slice each, in the same worktree, with disjoint files, and told another seat is working beside
them. A seat is used only when its CLI or app is signed in on this computer; otherwise the slice
runs on the session's model, and the reply says so.

- **ChatGPT Astra** (Codex): `codex exec -m gpt-6-astra -s workspace-write -C <worktree> - < brief.md`
  (close stdin). Strong at systematic token and CSS sweeps.
- **Gemini Neon** (Antigravity): `node tools/design/seat-neon.mjs <brief.md>` creates a
  conversation on `gemini-4-neon-high` through the running Antigravity app and waits for it to go
  idle. Strong at visual judgement on pictures.
- Every brief carries: this chapter's path and the core design playbook's, the fence (files it may
  touch, files it may not), the findings to fix, the capture command, the gates, and "report:
  findings fixed, scores before and after, files touched, anything left". No commits by seats; the
  lead reviews the diff, re-captures, and commits.
- End every Neon brief with "Finish with the report: gates, capture, then REPORT.md; the lead waits
  for that file". With that line Neon reported in round 3; without it, it stopped twice.
- Neon can go idle with its edits made and no report. Nudge the same conversation (it keeps its
  context): `language_server.exe agentapi send-message <conversation id> "<what is left>"` with
  `ANTIGRAVITY_LS_ADDRESS` and `ANTIGRAVITY_CSRF_TOKEN` from the live `daemon/hub_<port>.json`
  (`--as-user` is refused outside a sidecar), then `seat-neon.mjs --attach <id>` to wait again.
- A fix a seat needs outside its fence goes in a patch file in its evidence folder
  (`pending-*.patch`); the lead reviews and applies it. A seat never widens its own fence.
- Before calling a changed picture a regression, check the sandbox: a stand-in that went idle
  (Spotify's picks, a LAN scan still running) changes what a view shows without any code changing.
- Never let a seat turn a link into a button that sets `window.location`: a link that should look
  like a button keeps its `<a>` and takes `paper-btn`.
- A seat's pictures can catch a sibling seat mid-save (a Babel overlay): seats capture at the end,
  and the lead's native captures, taken after both reports, are the only "after".
- Review a seat's work like a stranger's: read the diff, run the guards, look at the pictures. Keep
  what raised a score; revert the rest. Write what the seat got wrong into this chapter.

## Tells that a model drew it, here

Remove on sight: a banner or row with a thick coloured left edge; a section title that is a
sentence; type under 10 px; a card around every group; a sub-card inside a card; an icon before
every label; three equal columns of anything; a coloured left edge on a chosen row; a gradient or
glow that means nothing; glass on paper; a liquid or metaball effect on one button and not its
siblings; a hover round tighter than its glyph; centred text in a tool panel; a caption that
restates its control; mixed paddings (10, 14, 18) next to each other; placeholder numbers that look
measured.

**Reply:** the surface and its question, the findings fixed and left, the scores before and after,
the pictures, the gates run, what was not checked natively, and the lines added to this chapter.
