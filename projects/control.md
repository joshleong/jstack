# This project: Control

A personal command center: a Rust daemon that measures the owner's projects, agents and
facilities, and a Rune interface that draws them.

## Read first

`AGENTS.md`'s Rules, then `docs/ARCHITECTURE.md`, then the area's own doc (`docs/PLAN.md` for what
is next and how each step is proven). The rules there outrank this skill.

## Layers

`control-core` holds every shape, free of I/O, and builds for wasm. `controld` does the I/O: it
measures, serves and stores. `control-ui` draws what the snapshot carries. Native-only interface
code goes behind `cfg(not(target_arch = "wasm32"))`.

## Rules that bind

- **Unmeasured is `None`.** Never a default that looks measured. A state carries its source and time.
- **A person's press stays a person's.** A route `AGENTS.md` calls a person's is an API route and
  never an MCP tool; the test that pins the tool list passes unchanged.
- **Probes only read.** Another project's files change only in a run's own worktree.
- **Loopback only,** with the token on every `/api` call. No route skips `guard`.
- **Nothing private in the repo:** no people, tokens, measurements, addresses, kept frames or
  `docs/shots/live*`. Sample data is invented.
- **Reported, observed, inferred, told, measured and claimed stay labelled** wherever a page shows
  them.
- Never run `cargo fmt`. The code keeps long lines on purpose.

## Gates

Run the ones the change touches, in this order:

- Every change: `cargo test --workspace`.
- `control-core`: it still builds for wasm (`cargo xtask web-build` when its types changed).
- Daemon: the matching `cargo run -p controld -- …` command from `AGENTS.md`, run against the
  sample or a live daemon, and its output read.
- Interface: see "Design".
- A new page or feature card gets a `FEATURES` entry and, if it needs one, a `sample*` scene.
- Docs: a new command, scene or route is added to `AGENTS.md` and the area's doc in the same change.

## Design

- **The contract:** Foundation's tokens in `crates/control-ui/src/theme.rs`. No colour literal
  outside that file, and no radius but `R_PAPER`, `R_CARD`, `R_PANE` or a pill.
- **Specimen and capture:** a `sample*` scene with invented data is the specimen. Capture with
  `cargo run -p control-ui -- --snap out.png --scene <scene>` at the default size and at
  `--size 1000x760`, by day and by night (`sample-day`, `sample-night`, or the scene's `-night`
  twin), and look at every picture.
- **Layout:** nothing draws outside its box. Text wraps (`.wrap()` with `.shrink().min_w(0.0)` in
  a row), is clipped, or the row wraps (`.flex_wrap()`). Every text field is `view::field_input`.
- **Sound:** synthesized in `sound.rs`, quiet, under a third of a second. No audio files.
- **Evidence:** commit `sample*` pictures only.

## Model

Station cells are drawn from numbers in source (`control_core::cell`) or from FactoryForm's own
export; nothing the source does not give is drawn. Meshes live in `<home>/twin/meshes`, never in
the repo. `cargo run -p controld -- robotics ranges` is the control sweep: every joint through its
whole range, then random poses. A simulation never reaches a robot.

## Records

`PLAN.md` cards and `docs/PLAN.md` steps; `AGENTS.md` for commands, scenes and rules; the area's
doc; the `FEATURES` catalogue. `control jstack` shows this skill's installs and what they measure.

## Commits

`area: what changed`, as in `git log`. Each commit passes `cargo test --workspace` on its own.
Commit only when the person asked; push and open a PR only when they asked for that.

## The jstack source

`C:\Dev\jstack` (`[jstack] path` in `control.toml`). Install with
`node install.mjs C:\Dev\Control --project control`.
