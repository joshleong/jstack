# This project: Control

A personal command center: a Rust daemon (`controld`) that measures the owner's projects, agents
and facilities, and a Rune interface (`control-ui`) that draws them, as a desktop app and a wasm
build.

## Read first

`AGENTS.md` whole (Commands, Rules, Driving the interface as an agent), then `docs/ARCHITECTURE.md`,
then the area's own doc: `docs/PLAN.md` for what is next and how each step is proven,
`docs/ROBOTICS.md`, `docs/CODE.md`, `docs/RELEASING.md`, `docs/VMS.md`, `docs/LAB.md`,
`docs/REMOTE.md`, `docs/BRAIN.md`, `docs/AGENT-JOBS.md`, `docs/CAMERA-BODIES.md`,
`docs/TWIN-STILLS.md`, `docs/FACTORYFORM.md` as the area needs. A brief in `docs/issues/` is the
card for its work. The rules there outrank this skill.

## Layers

- `control-core` holds every shape, free of I/O, and builds for wasm. It is the pure middle:
  boundary checks live in `controld`.
- `controld` does the I/O: it measures (probes), serves (`/api` on loopback, MCP at `/mcp`) and
  stores (`<home>/control.sqlite`).
- `control-ui` draws what the snapshot carries. Native-only interface code goes behind
  `cfg(not(target_arch = "wasm32"))`.
- `control-sim` draws simulation stills; it has no network code.
- `xtask`: the wasm build, the icon, the desktop release.

## Rules that bind

- **Unmeasured is `None`.** Never a default that looks measured. A facility or asset state carries
  its source and time. Reported, observed, inferred, told, measured and claimed stay labelled
  wherever a page shows them. Cleanups break this most: check it on every diff.
- **A person's press stays a person's, and is never an MCP tool.** Answering an approval, opening,
  merging or updating a pull request, running a build again, moving a plan card, opening an issue,
  starting a VM or an agent job, flashing firmware, writing a card, a camera body's function,
  pulling model weights or starting a tune, installing an update, connecting a desktop, aiming
  ARTEX, running a to-do, and the voice, Brain and computer-use routes are API routes for the
  interface and are deliberately not MCP tools. A test pins the tool list, and it passes unchanged.
  In the interface a merge, a branch update and a re-run each take two presses.
- **Probes only read.** Another project's files change only in a run's own worktree
  (`<home>/worktrees/<project>-run-<id>`, branch `control/run-<id>`). A run never touches a
  checkout and never pushes; no flag that skips a harness's permissions is added (a test enforces
  it). A plan file is edited in its own text, never parsed and written back.
- **GitHub is reached through `gh`,** one account's token per call, kept nowhere. Control merges
  only what GitHub calls ready, never with `--admin`, `--auto` or `--delete-branch`. A T3 thread
  Control starts is always `approval-required`.
- **Loopback only,** with the token on every `/api` call but sign-in. No route skips `guard`, and
  the token never goes in a URL (use a ticket). `/peer/*` is the one exception and answers only
  this machine's own tailnet login.
- **Nothing private in the repo:** no people, tokens, measurements, addresses, device keys, kept
  camera frames, station meshes, twin stills, robot model files or `docs/shots/live*`. People live
  in the local store; addresses and keys in `<home>/fleet.toml`. Sample data
  (`crates/control-ui/src/sample.rs`) is invented and describes no real repo or person.
- **The person's prompts and messages stay local** (`<home>/voice.sqlite`); routes answer counts
  and metrics, never raw text. A draft is never sent by Control.
- **A simulation never reaches a robot,** and simulation is gentle on the machine: one job at a
  time, low priority, half the cores, no video, CPU rendering. Do not raise these in code;
  `control.toml` sets them.
- **Work the person must do becomes a runnable to-do.** When a change leaves an install, a sign-in,
  a licence, a hardware step or a verification command for the person, add it with
  `cargo run -p controld -- todos add --title … [--terminal CMD | --setup GUIDE/STEP | --url URL | --view TARGET]`.
  Running it is the person's press.
- Outside tools are methods, not dependencies (AnyMachine, doop, REA, rust-anything): no code of
  theirs is in the repo.
- **Never run `cargo fmt`.** The code keeps long lines on purpose.
- Rune is pinned by rev in five places (`crates/control-ui/Cargo.toml` and four
  `[patch.crates-io]` entries in the root `Cargo.toml`), bumped together with
  `rust-toolchain.toml`.
- Pushing, merging, opening a PR and releasing wait for the person.

## Gates

Run the ones the change touches, in this order:

- **Every change:** `cargo test --workspace` (it drives the interface through Rune's headless
  runtime). A failing test at the base is reported in one line, not fixed silently.
- **`control-core` types changed:** it still builds for wasm (`cargo xtask web-build`).
- **Daemon:** the matching `cargo run -p controld -- …` command from `AGENTS.md` (`doctor`,
  `scan --full`, `robotics …`, `fleet …`, `code …`, `todos …`), run against the sample or a live
  daemon, and its output read.
- **Interface:** see "Design".
- **A 3D scene:** `cargo run --release -p control-ui -- --measure <scene> [--frames N] [--json]`
  for how long it takes to draw on this machine's CPU and how many faces it has.
- **A new page or feature card** gets a `FEATURES` entry (a test holds that every page has one)
  and, if it needs one, a `sample*` scene with invented data.
- **The release path:** `cargo xtask release …` (`docs/RELEASING.md`), with `cargo test -p xtask`.
  It is the person's to run.
- **Docs:** a new command, scene or route is added to `AGENTS.md` and the area's doc in the same
  change.

## Driving the app

- **As a person:** `cargo run -p controld -- serve` on http://127.0.0.1:7717 (loopback) serves
  `web/dist` (`cargo xtask web-build`) behind the ticket it prints; the native window is
  `cargo run -p control-ui`, which reads `CONTROL_URL`.
- **As a check or an agent:** the window runs headless (`--snap out.png --scene <scene>`,
  `--tree`, `--script`); an agent takes the token from `control home` and makes the calls in
  `AGENTS.md`, or the same as MCP tools at `POST /mcp`.
- **The cheapest repro:** `cargo test -p control-core` or `cargo test -p controld`.
- **Sharing the machine:** one daemon per home holds the sole lock and the desktop app may hold
  7717, so a scratch daemon takes `CONTROL_HOME=<scratch>`, `--port N` and `CONTROL_T3_AUTOSTART=0`.
- **One cargo at a time, through the gate** (`AGENTS.md`, Rules): on the owner's Windows machine
  run `pwsh -NoProfile -File "$env:USERPROFILE\.cargo\gate.ps1" <cargo arguments>`, never bare
  `cargo`, and no `cargo test --workspace` there: test the crate you changed with a filter, push,
  and let CI run the whole suite. The machine resets under parallel compiles.
- **Stand-ins:** the `sample*` scenes and `robotics field run --sample`, on invented data.
- **Never started by an agent:** a VM, an agent job, a firmware flash, a model pull or a tune, the
  virtual camera body, a release. Each is a person's press.

## Design

- **The contract:** Foundation's tokens in `crates/control-ui/src/theme.rs`. No colour literal
  outside that file, and no radius but `R_PAPER`, `R_CARD`, `R_PANE` or a pill.
- **Specimen and capture:** a `sample*` scene with invented data is the specimen. Capture with
  `cargo run -p control-ui -- --snap out.png --scene <scene>` at the default size and at
  `--size 1000x760`, by day and by night (`sample-day`, `sample-night`, or the scene's `-night`
  twin), and look at every picture. `--list-scenes` lists them; `live*` reads the running daemon.
- **Layout:** nothing draws outside its box. Text wraps (`.wrap()` with `.shrink().min_w(0.0)` in
  a row), is clipped, or the row wraps (`.flex_wrap()`). Every text field is `view::field_input`
  (a test enforces it). Placeholders are short enough to read whole at the compact width.
- **Sound:** synthesized in `sound.rs`, quiet, under a third of a second (a test enforces it). No
  audio files; headless runs and tests are silent.
- **Evidence:** commit `sample*` pictures only.

## Model

Station cells are drawn from numbers in source (`control_core::cell`) or from FactoryForm's own
export (`control_core::station_cell`); nothing the source does not give is drawn. Meshes live in
`<home>/twin/meshes`, never in the repo. `cargo run -p controld -- robotics ranges` is the control
sweep: every joint through its whole range, then random poses, on MuJoCo's collision pass; a model
with nothing to collide is refused, never passed. A simulation never reaches a robot.

## Instruments

`cargo run -p controld -- doctor` and `-- scan --full` (what the daemon measures), the `--snap`
scenes at both sizes, `--measure` for frame time and faces, `robotics ranges`, and
`cargo test --workspace` with its timings.

## Records

`PLAN.md` cards and `docs/PLAN.md` steps; the briefs in `docs/issues/`; `AGENTS.md` for commands,
scenes and rules; the area's doc; the `FEATURES` catalogue. Runnable to-dos for the person in
`<home>/control.sqlite`.

## Commits

`area: what changed`, as in `git log`, by `writing.md`. Each commit passes `cargo test --workspace`
on its own. Commit only when the person asked; push and open a PR only when they asked for that.

## The jstack source

`C:\Dev\jstack` (`[jstack] path` in `control.toml`). Install with
`node install.mjs C:\Dev\Control --project control`; check with `--check`. Control draws
the source and every project's copy at Agents → jstack and as `control jstack` (`docs/JSTACK.md`).
Decisions about the look are rows in `docs/DESIGN.md`, in a section headed with its day; Settings
shows them from there.
