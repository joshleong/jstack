# This project: Vision

Pacific Futures Studio: a shared design archive on the web (Next.js and Supabase), and Vision, a
desktop flow compositor (Tauri 2) holding engineering tools (ModelForm, SolidForm, MotorForm,
ElectroForm, WoodForm and more). Josh is the director; he reads `docs/CHANGELOG.md`, the evidence
and the Archive, and is not watching live.

## Read first

`CLAUDE.md` §0 (the session's order) and §1 (the invariants), then the section for what you touch
(§3 TypeScript, §4 database, §5 Rust), then the area's own doc: `docs/VISION_ROUTINE_SPEC.md` (what
Vision is for, where each view stands, how to pick work), `apps/vision/DESIGN.md` for any interface
in Vision, `docs/workbench/SPEC.md` for ModelForm, generators and solvers, and the ADR the code
names. Codex reads the same rules as `AGENTS.md`. Those rules outrank this skill.

Before choosing work: a 3 to 5 sentence gap assessment against the current phase's acceptance
criteria (`docs/IMPLEMENTATION_PLAN.md`), then the top backlog item or board card unless the
assessment found something worse.

## Layers

- Shared shapes live in `packages/schema` and `packages/flow-core` (types, zod schemas, op kinds,
  the `FlowDocument` format), never in an app-local copy.
- Logic lives in a module with tests; a React component draws it and a Tauri command only passes it
  through. Rust commands are thin; logic is in tested modules.
- Parse with zod at every route input, op payload, provider response and flow document.
- Every mutation of client-editable rows goes through `apps/web/lib/ops/apply.ts`.
- The interface grows in `packages/ui` (`tokens.css`, `motion.ts`, `gl.ts`) and is shown on
  `/design` before a screen or a node uses it.

## Rules that bind

- **The `CLAUDE.md` §1 invariants:** director decisions are the only approvals (agents write
  `item_notes`); lineage is never broken; nothing paid runs implicitly (no background generation,
  no automatic retries on provider errors); offline is first-class (sync idempotent by `op_id`);
  keys never reach clients; one schema; bright, not dark; no placeholder that pretends to be final;
  no Java.
- **Behaviour Josh has not yet seen replaced stays reachable** (`CLAUDE.md` §8): the one exception
  to "delete the old API in the same change".
- **A snapshot or golden file is a pin.** Never run a test with `-u` to make a change pass.
- **What waits for Josh:** pushing, opening a PR, a paid provider call, deleting data, applying a
  migration to the cloud project, messaging anyone. Where the spec is ambiguous, take the choice
  that keeps director data safest and paid actions most explicit, write it in `docs/decisions/`,
  and continue; a decision only he can make is a Proposal in `docs/BACKLOG.md`.
- **Other agents edit this checkout.** Files you did not change stay unstaged and untouched, even
  when they show as modified. Stage by path, never `git add -A`. Read-only reference checkouts
  (`C:\Dev\WildChild`, `C:\Dev\AirformDataRoom`, `C:\Dev\t3code-reference`,
  `C:\Dev\Hardware-Board-Manager`) are outside every fence.
- Never end a session on a red build or a half-applied migration.

## Gates

- **While working:** the area's own checks (`npm run typecheck -w apps/vision`,
  `npx vitest run <file>` in the workspace).
- **Before each commit:** `npm run typecheck && npm run lint && npm test` at the root. A check that
  already fails at the base is reported in one line, not fixed silently and not blamed on the
  change.
- **Rust:** `cargo test --manifest-path apps/vision/src-tauri/Cargo.toml`, or the crate's own
  `cargo test` under `crates/`. Rebuild the wasm a crate feeds when the crate changed.
- **Database:** a new numbered idempotent migration (never an edited one), a pgTAP test per policy
  and trigger (`supabase start && supabase test db`), and `npm run gen:types` in the same change.
- **Providers:** grep for keys before the commit. Nothing paid runs in a test or a check.
- **The release path:** a new worker, a dynamic import or a change to how the app is bundled runs
  `npm run build -w apps/vision`. The typecheck and the tests do not bundle; the release does (a
  worker that imports lazily broke v0.2.125 on 2026-12-06). A desktop phase is done when the CI
  matrix builds both platforms on a tag.
- **Sync:** the airplane test (network off, act, relaunch, network on), step by step with row
  counts before and after.
- **A new package, crate, worker or Tauri command:** `node tools/workbench/graph.mjs --write`
  (`apps/vision/tests/workbench.test.ts` fails otherwise), and a line in
  `docs/workbench/TRACKER.md` when it is in the workbench's scope.

**The heavy lock.** This PC resets under parallel load. Before any build, test suite, typecheck,
capture or solve: `mkdir /c/Dev/Vision/.claude/worktrees/.heavy-lock`; if it exists, wait (stale
after 40 minutes); `rmdir` it after. Vitest with `--maxWorkers=2`, cargo with `-j 2`, one headless
browser at a time, no GPU flags. Subagents take the same lock. Commit before a heavy run.

## Driving the app

- **As a person:** `npm run dev -w apps/vision` (Vite on http://localhost:1420, which the
  Tauri shell loads; `npm run vision:dev` is the shell); the Archive is `npm run dev -w apps/web`.
- **As a check:** `npm run test:e2e -w apps/web` runs on its own server (127.0.0.1:3001) and a
  fresh `STUDIO_DATA_DIR`. Natively, `node tools/vision-desktop/check-build.mjs --install` makes
  Vision Check (`vision-check.exe`, its own app data), which the `native-*-walk.mjs` scripts
  beside it drive over WebView2's CDP; `tools/vision-drive.mjs` is the macOS driver.
- **The cheapest repro:** `npx vitest run <file>`; Rust with the crate's `cargo test -j 2`.
- **Sharing the machine:** the heavy lock above first, one dev server at a time
  (`docs/guides/pc-resets.md`), and a second Vite on its own `--port N --strictPort`.
- **Stand-ins:** none for providers; `design-local` runs the Archive with no Supabase address.
- **Never started by an agent:** a paid call or a generation, Sign in with Google, an agent turn,
  an install over Josh's Vision (`tauri-app.exe`).

## Design

- **The contract:** `apps/vision/DESIGN.md` (§0 the order of authority, §1 colour, §2 panels, §6
  controls, §7 motion, §9 words, §10 drawings, §12 assemblies, and the section for the surface's
  kind). Tokens in `packages/ui`. A rule that changes is changed there in the same commit. Say which
  level a change starts at (a rule, a token, a primitive, a pattern or a view); a lower level never
  overrides a higher one.
- **Every panel adapts to its own width** (Josh, 2026-10-04): narrowest width first, container
  queries, never the window's width. As it narrows, decoration leaves first, then secondary groups
  take their own row, and nothing spills. A 3D or drawing stage re-frames on resize. Forms are a
  grid of same-height controls with short captions.
- **Specimen:** build it in `packages/ui` and show it on `/design` first. A surface with no way to
  be captured gets a `/design` sub-page of its own (the whole of `/design` is too heavy to drive).
- **Capture:** `node tools/design/panel-check.mjs --url <page> --panel <css> --out <dir>` at 260,
  400 and 560 px, by day and by night; it counts spills, cut-offs, uneven control rows, small press
  targets and side-line selections, and must end with no FAIL. Press each tab and fold (`--press`)
  and set the theme on the page (`--attr data-day-theme=strata`), and check the picture changed.
  Check under Strata (`?day-theme=strata`): a surface that keeps its colour is painted outside the
  tokens.
- **Rules a check enforces:** chosen is a full `--color-chosen` fill, never a side line
  (`node tools/design/selection-accents.mjs`). Springs from `@pacific/ui/motion`, never React state
  on the hot path, inside the motion budget, following `--night`. Never a raw range input. Words a
  person reads are 11 px and up; only a stage tag's values and a unit go smaller, never under 9 px.
  Type sizes from the `--text-*` tokens, six at most on one surface.
- **Prove it natively** when the change touches a stage, the window or a webview-only behaviour.
  `/design` proves the primitive; the view is proved in the running app. Say which edition was
  checked; "not native-checked" is a valid line, a silent skip is not.

## Model

- SolidForm builds on the pinned SolidCraft engine: predict, build in stages, measure each
  (`apps/vision/src-tauri/solidcraft/skills/`). The samples in `src-tauri/solidcraft/*.json` must
  still build, with bill of materials, mass and interference.
- One reference model per machine produces both the section drawing and the solid script
  (ADR-181); `reference.test.ts` holds them together.
- Golden and refusal fixtures for geometry (`crates/form/tests`): a kept file matches byte for byte.
- Assemblies snap at 0.1 mm and 6° (`DESIGN.md` §12). Drawings come from the model the 3D shows and
  say "not checked by an engineer" (§10). Every assumption carries a grade (§4c).
- Where parts meet there is a fastener, a seam or a drain; a test holds it.

## Instruments

| Instrument | What it tells you |
|---|---|
| `node tools/launch-film/audit.mjs --url <vite> --out <dir>` | every view and sub-tool: did it draw, did it say stub or desktop-only, page errors, a picture |
| `node tools/design/panel-check.mjs --url <page> --panel <css> --out <dir>` | one panel at 260, 400, 560 px: spills, cut-off words, uneven rows, small targets |
| `node tools/design/selection-accents.mjs` | selections marked by a side line |
| `node tools/security/csp-walk.mjs --dir apps/vision/dist` | what the window's policy blocks in each view |
| `node tools/design/page-speed.mjs`, `tools/perf/perf-look.mjs` | time to draw |
| the area's own `tools/<area>/*-look.mjs` | that tool's stages and panels, captured |
| `node tools/circuits/fab-render.mjs <package> --out <dir>` | ElectroForm reading a real fabrication package end to end |
| the pinned SolidCraft CLI on `apps/vision/src-tauri/solidcraft/*.json` | SolidForm's samples still build; BOM, mass, interference |
| the root checks and their timings | slow or flaky tests |
| `docs/CHANGELOG.md` "Limits / next", `docs/kanban/BOARD.md`, `docs/BACKLOG.md` | what was promised and not done |

The practitioner checks for a tool's substance use the engineers' own files (an Altium package, a
machine designer's BOM and joint limits). `vision-improve` (`.claude/skills/vision-improve`) is
Vision's name for the `improve` playbook; `docs/VISION_ROUTINE_SPEC.md` §4 decides what comes
before improvement work.

## Records

- Evidence in `docs/evidence/<yyyy-mm-dd>_<slice>/` with a `README.md` (what was tested, on which
  platform, what is still missing). A cleanup compares before and after pictures of the same view.
- `docs/CHANGELOG.md`, newest first, in the §7 format (Changed, Evidence, Limits / next), for a
  feature and for a cleanup of any size worth Josh's reading. `docs/BACKLOG.md` per phase, with
  Proposals.
- The board: `docs/kanban/BOARD.md` (Doing, Next, Backlog, Waiting on Josh, Done), each card a
  GitHub issue; move a card by moving its line and running `npm run kanban -- --push`. Bugs found
  become cards.
- `docs/workbench/TRACKER.md` in the workbench's scope. The scoreboard is
  `docs/improve/SCOREBOARD.md`.
- Generated files (the `docs/workbench` graph, the floorplan, `supabase.types.ts`) are written
  once, at the end, by the lead.

## Commits

Conventional (`feat(vision): …`, `feat(web): …`, `refactor(vision): …`, `db: …`, `docs: …`,
`ci: …`), matching the changelog entry, by `writing.md`. Each commit passes the root checks on its
own. Committing to the local branch is part of the work (`CLAUDE.md` §0). Pushing and opening a PR
wait for Josh.

## The jstack source

`C:\Dev\jstack`. Install with `node install.mjs C:\Dev\Vision --project vision`; check with
`--check`. `C:\Dev\Vision-fix` is a worktree of this repository and takes the same install.
