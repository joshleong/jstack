# This project: Vision

Pacific Futures Studio: a shared design archive on the web, and Vision, a desktop app holding
engineering tools (ModelForm, SolidForm, MotorForm, ElectroForm and more).

## Read first

`CLAUDE.md` §1 (the invariants) and the section for what you touch (§3 TypeScript, §4 database,
§5 Rust), then the area's own doc: `apps/vision/DESIGN.md` for any interface, `docs/workbench/SPEC.md`
for ModelForm, generators and solvers, and the ADR the code names. Those rules outrank this skill.

## Layers

Shared shapes live in `packages/schema` and `packages/flow-core`, never in an app-local copy. Logic
lives in a module with tests; a React component draws it and a Tauri command only passes it
through. Parse with zod at every route input, op payload, provider response and flow document.

## Rules that bind

- The `CLAUDE.md` §1 invariants: director decisions, lineage, nothing paid implicitly, offline
  first, keys never reach clients, one schema, bright not dark, no placeholder that pretends.
- Behaviour Josh has not yet seen replaced stays reachable (`CLAUDE.md` §8): the one exception to
  "delete the old API in the same change".
- Never run a test with `-u`.
- A paid provider call, applying a migration to the cloud project, pushing and opening a PR wait
  for Josh.
- Other agents edit this checkout. Stage by path.

## Gates

- While working: the area's own checks (`npm run typecheck -w apps/vision`, `npx vitest run <file>`).
- Before each commit: `npm run typecheck && npm run lint && npm test` at the root.
- Rust: `cargo test --manifest-path apps/vision/src-tauri/Cargo.toml`, or the crate's own tests.
  Rebuild the wasm a crate feeds when the crate changed.
- Database: a new numbered idempotent migration (never an edited one), a pgTAP test per policy
  and trigger, and `npm run gen:types` in the same change.
- Providers: grep for keys before the commit. Nothing paid runs in a test or a check.
- A new worker, a dynamic import or a change to how the app is bundled: `npm run build -w apps/vision`.
  The typecheck and the tests do not bundle; the release does.
- A new package, crate, worker or Tauri command: `node tools/workbench/graph.mjs --write`.

**The heavy lock.** Before any build, test suite, typecheck, capture or solve:
`mkdir /c/Dev/Vision/.claude/worktrees/.heavy-lock`; if it exists, wait (stale after 40 minutes);
`rmdir` it after. Vitest with `--maxWorkers=2`, cargo with `-j 2`, one headless browser at a time.

## Design

- **The contract:** `apps/vision/DESIGN.md` (§0 the order of authority, §1 colour, §2 panels, §6
  controls, §9 words). Tokens in `packages/ui`.
- **Specimen:** build it in `packages/ui` and show it on `/design` first.
- **Capture:** `node tools/design/panel-check.mjs --url <page> --panel <css> --out <dir>` at 260,
  400 and 560 px, by day and by night; it must end with no FAIL. Check under Strata
  (`?day-theme=strata`): a surface that keeps its colour is painted outside the tokens.
- **Rules:** chosen is a full `--color-chosen` fill, never a side line
  (`node tools/design/selection-accents.mjs`). Springs from `@pacific/ui/motion`. Never a raw range
  input. Words a person reads are 11 px and up.
- **Prove it natively** when the change touches a stage, the window or a webview-only behaviour.
  Say which edition was checked.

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

`node tools/launch-film/audit.mjs` (every view), `tools/design/panel-check.mjs`,
`tools/design/selection-accents.mjs`, `tools/security/csp-walk.mjs`, `tools/design/page-speed.mjs`,
`tools/perf/perf-look.mjs`, the area's `tools/<area>/*-look.mjs`, `tools/circuits/fab-render.mjs`.

## Records

Evidence in `docs/evidence/<yyyy-mm-dd>_<slice>/` with a `README.md`. `docs/CHANGELOG.md` in the §7
format. The board card on `docs/kanban/BOARD.md`. `docs/workbench/TRACKER.md` when in the
workbench's scope. The scoreboard is `docs/improve/SCOREBOARD.md`.

## Commits

Conventional (`feat(vision): …`, `refactor(vision): …`, `db: …`, `docs: …`), matching the changelog
entry. Committing to the local branch is part of the work (`CLAUDE.md` §0). Pushing and opening a
PR wait for Josh.

## The jstack source

`C:\Dev\jstack`. Install with `node install.mjs C:\Dev\Vision --project vision`.
