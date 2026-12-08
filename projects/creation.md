# This project: Creation

A local-first creative studio: encrypted, immutable originals in an Archive, linked to ComfyUI,
Blender, Plasticity, a node Board and StructureForm with its generated building twin.

## Read first

`AGENTS.md` and the doc for the area: `docs/CONTINUOUS-DEVELOPMENT.md`'s source map and
boundaries, then `docs/SPEC.md`, `docs/SECURITY.md`, `docs/TOOLS.md` or `docs/TWIN.md` as the area
needs. The rules there outrank this skill.

## Layers

Name the layer a change belongs to before writing it. A piece of state has one owner.

- `src/`: the React interface, shared by desktop and web. It draws and asks; it does not decide
  privacy.
- `src-tauri/src/`: the desktop's native code. It owns the vault, persisted project identity, the
  private-project policy, containment and the broker to the Hub.
- `server/`: Creation Hub, the loopback Node process that runs the owner's own tools.
- `worker/`: the isolated Python generation worker and its node policy.
- `supabase/` and `api/`: the cloud side. Additive, versioned migrations only.

## Rules that bind

- **A cleanup never touches a security boundary in passing.** Encryption, the worker policy,
  containment, permission checks, IPC and capability scope are outside every fence unless the owner
  named them, and then the change carries a threat-model delta and negative tests
  (`docs/SECURITY.md`).
- **Originals are immutable and provenance is kept:** original, derived-from, prompt, seed, version.
- **Agents propose bounded data and never write geometry.** Blender work goes through the typed
  list of allowed operations; there is no operation that runs Python, and none is added. A twin
  agent returns a numbers-only spec patch.
- Use synthetic fixtures. Never commit a credential, a model weight, a user archive or a personal
  document.
- Pushing, deploying, running a migration and syncing the GitHub board wait for the owner's word
  in the current request. Source push and website deployment are separate steps.

## Gates

Narrowest first:

- TypeScript or interface: `npm run build`, then the module's Vitest files.
- Hub: its Vitest file (`src/*-hub.test.mjs`). Native: `cargo test --manifest-path src-tauri/Cargo.toml`.
- Worker or `tests/`: `python3 -m unittest discover -s tests -v`. A change to worker, node or
  runtime behaviour also needs the real-engine test selected by name; a skipped test proves nothing.
- Anything a person sees: the Playwright spec for that journey, run alone. Restore any screenshot
  under `docs/evidence/` that the run rewrote and the change did not mean to.
- Before a commit: `npm run check`. Before a push: the browser suite compared against a run of the
  base (read ISS-162 first; never push with it newly red).
- A web change: the first download stays inside its budget (`node scripts/measure.mjs`). The budget
  is a ratchet; it is not raised to pass.

## Design

- **The contract:** `docs/DESIGN-LANGUAGE.md`, tokens in `src/tokens.css`, themes in `src/themes.ts`,
  motion in `src/motion.css`, springs in `src/board/physics.ts`. The look is carrier and face
  (`design/cards.md`); glass and gradients are gone and are not brought back.
- **Roles to tokens:** ground `--whiteboard` / `--canvas`; carrier `--tool-track`; face `--paper`;
  hairline `--line` / `--tool-rule`; ink `--ink`, `--ink-secondary`, `--muted`; type `--ui-11` …
  `--ui-22`; corners `--radius-control` 5, `--r-panel` 8, `--r-dialog` 12; kinds `--kind-*`; lanes
  `--lane-*`; states `--danger`, `--warning`, `--success`; the action `--accent`.
- **Rules:** solid colours only in stylesheets (a test fails on a gradient); Graphite, the default
  theme, is monochrome; never a plain range or number input (`RangeSlider`, `Stepper`). Style
  counts may fall and never rise (`node scripts/design-audit.mjs`).
- **Capture:** 390 and 1440 px, light and dark. A new look or motion from outside is adopted
  through the Design Lab (`/lab`, the `design-lab` skill) with its licence recorded.

## Model

The building twin is a transaction (`docs/TWIN.md`): the same spec always gives the same document;
`checkSpec` range-checks every number first; the review covers clashes, flow conservation and
coordination rules and says what it does not check; a failed run leaves the previous model on
screen. Check against outside oracles (`tests/test_form_oracles.py`) and build every setting at
both ends of its range.

## Records

`docs/project-log.json` gets the change and every issue found or fixed; only the lead writes it.
Regenerate with `UPDATE_LOG=1 npx vitest run src/project-log.test.ts`, then run that test without
the variable. Evidence in `docs/evidence/`. A substantial slice leaves the completion record from
`docs/CONTINUOUS-DEVELOPMENT.md`.

## Commits

`type(area): what changed (ISS-…, RM-…)`. Commit, push and deploy by the owner's instruction in
the current request.

## The jstack source

`C:\Dev\jstack`. Install with `node install.mjs C:\Dev\Creation --project creation`.
