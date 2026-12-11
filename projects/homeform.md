# This project: HomeForm

The house expressed in Vision's design language: a fork of Home Assistant running as an always-on
hub, a Rust and Tauri 2 native client for desk, phone and wall, and the Shiba, the voice of the
house. A sibling of Vision, to be absorbed into it as a sub-app later. Josh is the director; he
reads `docs/CHANGELOG.md` and the evidence, and is not watching live.

## Read first

`AGENTS.md` §0 (the session's order) and §1 (the invariants). Then `docs/PLAN.md`, the current
phase in `docs/IMPLEMENTATION_PLAN.md`, `docs/BACKLOG.md`, the last three entries of
`docs/CHANGELOG.md`, and the deep-dive doc for the area (`SPEC`, `DESIGN`, `SHIBA`, `SPACES`,
`INTEGRATIONS`, `OPTIMIZATIONS`, `FORK_STRATEGY`, `VISION_ABSORPTION`). The invariants outrank
this skill; where jstack and HomeForm disagree, HomeForm wins and the reply says which rule it
held.

Before choosing work: a 3 to 5 sentence gap assessment against the current phase's acceptance
criteria, then the top backlog item unless the assessment found something worse (add it to the top
with a one-line reason).

This project's own chapter is installed beside this file: `project/design.md`, the design language
in numbers, how each step of the design playbook runs here, the CSS traps of this repository, and
how other models sit as design seats.

## Layers

- `packages/home-schema`: every type and zod schema, at every boundary (Tauri channel, hub
  WebSocket, tool arguments, storage). No app-local copy; no `any` without a comment.
- `packages/home-core`: domain logic as pure functions with Vitest tests. Views stay thin and read
  state through `useSlice` selectors.
- `packages/home-ui`: React on `@pacific/ui`. A new primitive goes here and onto the design board
  (`apps/homeform/src/design`, `/design`) before any view uses it.
- `apps/homeform`: the Tauri 2 and React 19 app (desk, phone and wall postures).
- `crates/homeform-core`: Rust logic (client, hubd, camera, assist, mcp features); never logic in
  `src-tauri`. `hubd/`: the hub daemon binary.
- `hub/`: the compose file and the `custom_components/homeform` integration (Python, async,
  typed, `voluptuous`), preferred over core patches.
- `fork/`: Home Assistant core and frontend, changed only through `fork/*/patches`.
- `vendor/pacific/`: pinned `@pacific/*` copies. Never edited; changes go upstream to Vision under
  "Upstream to Vision" in `docs/BACKLOG.md`.

## Rules that bind

- **The `AGENTS.md` §1 invariants:** opening the house is never voice-only (T2 actions need an
  on-screen slide or PIN; `docs/SHIBA.md` §5); configuration changes are proposals a person applies,
  each an op `{op_id, baseVersion}` that can be reverted; nothing paid runs implicitly (cloud voice
  needs slide-to-enable consent on each launch and shows its cost live); the house works offline;
  keys never reach the webview; cameras are private by default; one schema; one design language;
  no placeholder that pretends to be final; absorbable always (`homeform_` command prefix, state
  types are `Default`, Rust in `crates/homeform-core`, panes take `active` and draw no window
  chrome, storage keys `vision.home.*.v1`).
- **Go ahead without asking:** edits, local commits on a feature branch, tests, builds, sandbox hub
  runs, prototypes, worktrees under `D:/build`.
- **Ask Josh first:** `git push`, opening or merging a PR, anything that reaches `main` (a push to
  `main` cuts an app update), messages to anyone, anything paid (cloud voice, model APIs beyond this
  session).
- **Never:** write to the real hub (`:8123`) from a test (test writes go to the sandbox, `:8124`);
  play sound to test a speaker; weaken a T2 gate, the proposal-only rule or the keys rule, even in a
  test or a shortcut; edit `vendor/pacific`, `C:\Dev\Vision`, the `ha-*-reference` checkouts, or a
  vendored copy of another project.
- **Other people's work:** a dirty checkout may hold Josh's or another session's edits. Never stage,
  stash, revert or reformat a file you did not touch. Commit by path, on the branch or worktree you
  were given, never on `main`.
- **Workers** (`subagent_type: "jstack-agent"`, `.claude/agents/jstack-agent.md`) never push, open a
  PR, message anyone, write to `:8123`, play sound or call a paid API: those are the lead's to ask
  Josh about. With no bar stated in a brief, a worker's change is no worse than its base and passes
  `npm run typecheck`, `npm run lint` and the tests of every package it touched.
- C: is nearly full: build output goes to `D:/build/homeform-target` (the gitignored
  `.cargo/config.toml`); the dev hub's data lives in `~/homeform-hub` inside WSL, never on
  `/mnt/c`.

## Gates

All green, output read, not assumed. A failure the base already has is reported in one line with
proof it fails on the base too.

- **Every change:** `npm run typecheck && npm run lint && npm test` (the colour, type-scale,
  surface and glass guards are in there).
- **Rust changed:** `cargo test --workspace` (in Bash, `export PATH="$HOME/.cargo/bin:$PATH"`).
- **The hub integration changed:** `npm run hub:test` (pytest in the harness image that matches
  `fork/core/UPSTREAM.lock`; no local Python needed). The dev hub: `npm run hub:up`, `hub:status`,
  `hub:logs`, `hub:down`, in WSL2 `Ubuntu-24.04` on `D:\WSL`.
- **Anything a person sees, or anything the hub can do:** proof on the real surface: screenshots or
  driver output in `docs/evidence/<yyyy-mm-dd>_<slice>/` with a README (what, which posture and
  device, what is missing). The browser edition (`.claude/launch.json` and the preview) has no hub
  and serves only `/design`; the native window is driven by `tools/drive*.mjs` (Playwright over
  WebView2 CDP). For hub work, the airplane test (hub off, act, hub on).
- **Before the commit:** the `simplify` skill over the diff, and comments that restate code
  stripped.
- Never end a session on a red build.

## Driving the app

- **As a person:** `npm run dev` (Vite on http://localhost:1440, strict); it has no hub, so it
  serves the design board at `/design`. A second session runs its worktree on another port.
- **As the native app:** `npx tauri dev` with WebView2's debugging port 9334 open, then
  `node tools/drive-native.mjs <evidence dir>` (or another `tools/drive-*.mjs`): Playwright over
  CDP, signed in with the sandbox's credentials, refusing any hub but `:8124`.
- **The hub:** `npm run sandbox:up` (demo devices on :8124). The shared sandbox mounts the last
  worktree's integration, so a worktree takes its own: `node tools/sandbox.mjs up --own <name>`.
- **The cheapest repro:** `npx vitest run` in the package, `cargo test -p homeform-core`, or
  `npm run hub:test`.
- **Stand-ins:** `tools/chat-stand-in.mjs` (the Shiba's chat), and Finance, SwitchBot and KEF's.
- **Never started by an agent:** a write to the real hub (:8123), a sound on a speaker, cloud voice
  or a paid call, `npm run release:homeform`.

## Design

- **The contract:** `docs/DESIGN.md` and the ADRs it names (ADR-024 type, ADR-025 radii, ADR-026
  glass, ADR-034 surfaces and night). Order of authority: the `AGENTS.md` invariants, then
  `docs/DESIGN.md`, then the design board (`apps/homeform/src/design`), then a view. A view that
  needs something the language lacks changes the language first.
- **Tokens:** `theme.css` (`--hf-*`, `--color-*`); no raw colour outside it
  (`tools/lint-colours.mjs`).
- **Specimen and capture:** the design board first; then the native window on the sandbox hub,
  never the house: `tools/design/views-shot.mjs` by day and by night at 1440 and 1024 px, and the HA
  pane with `tools/design/ha-skin-shot.mjs`. The commands, the numbers and the passes are in
  `project/design.md`.
- Light is the default theme. Springs write to styles, never to React state.

## Instruments

- **The cleanup inventory** (build it first, keep a lever worth keeping in `tools/` with a line in
  `tools/README.md`): unused exports and files (an import graph from `git grep`, or the TypeScript
  compiler API), duplicate shapes (types and zod schemas defined outside `packages/home-schema`),
  raw colours (`node tools/lint-colours.mjs --list`), stubs that do not say they are stubs,
  one-caller wrappers, files over about 600 lines, `any` without a comment, Rust logic in
  `src-tauri`. A cleanup scopes one area: one package, one app folder
  (`apps/homeform/src/<area>`), one crate or the hub integration.
- `tools/design/views-shot.mjs` (pictures and `measure.json`: rail width and padding, card padding
  and fill against the page, the type sizes in use), `tools/design/ha-skin-shot.mjs`,
  `tools/drive*.mjs`, `tools/parity`, `tools/bench`.

## Records

`docs/CHANGELOG.md` in Vision's format (Changed, Evidence, Limits / next), `docs/BACKLOG.md` (with
Proposals and "Upstream to Vision"), a spec choice made on Josh's behalf in `docs/decisions/`. When
the spec is ambiguous, take the choice that keeps the house safest and paid actions most explicit,
record it, and continue.

## Commits

Small conventional commits (`feat(app)`, `feat(core)`, `feat(hub)`, `fix(...)`, `refactor(...)`,
`chore(...)`, `fork:`, `docs:`), subtraction before reshape, each green, the message matching the
changelog entry. Local commits on a feature branch are part of the work; pushing waits for Josh.

## The jstack source

`C:\Dev\jstack`. Install with `node install.mjs C:\Dev\HomeForm --project homeform`; check with
`--check`. Installing replaces `.claude/skills/jstack` (and `.agents/skills/jstack`) whole: the
vendored pstack copy under it (`pstack/`, refreshed by `node tools/sync-pstack.mjs`) and HomeForm's
own `SKILL.md`, `worker.md` and playbooks give way to jstack's, whose core carries pstack's
playbooks and principles. `AGENTS.md` §6a, `.claude/agents/jstack-agent.md` and
`tools/sync-pstack.mjs` name those paths and change in HomeForm in the same commit as the install.
