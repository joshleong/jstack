# Changelog

## Unreleased

- `harness.md`, Worktrees: two checkouts never share one build folder; and `SKILL.md`, Parallel
  work: a machine's build lock is written in the rules file every harness reads. Both from Control
  on 2026-12-17, where a shared cargo target handed one session another's stale crate, and five
  builds ran at once because the gate was written only in one agent's memory.
- `design/atmosphere.md`: new. Living grain fields that breathe and follow the hand, charts and
  illustrations as line diagrams, agents working together drawn as a system, playful pills, an
  agent shown as its mark with a menu for the rest, a prompt as a command line, and fewer boxes.
  From Josh Leong's review of Control on 2026-12-10, his words quoted; his fifteen references are
  described, not kept. `taste.md` amends physicality, gradients, motion at rest and pills to match;
  the design map and playbook point to it.
- `design/flow.md`, "What a station could give", and `design/play.md`, "A character's thoughts": the
  two sections written in Foundation's installed copy on 2026-12-10, brought back to the source.

## 2.0.0 (2026-12-10)

Asked for by Josh Leong, 2026-12-10: "that skill is no where near as detailed as pstack … bring in
all of the skills of PSTACK and it's detailed introduction … the design skill is very lacking as
well … let's build a more robust jstack skill for design and engineering, be thorough."

- **All of pstack, adapted for Claude Code:** 22 playbooks beside our cleanup, design, model and
  improve; 24 principles, one file each, beside 10 of our own; 35 skills under `skill/skills/`;
  `worker.md`, `harness.md`, reviewer roles in `skill/agents/`. Pushing, merging and anything
  paid wait for the person's word in every playbook that lands work.
- **A design skill in five parts:** taste (our chapters, with `tables.md`, `sections.md`,
  `canvas.md`, `css-traps.md` and `language.md` new), craft and review adapted from impeccable
  for application UI, motion and design engineering adapted from Emil Kowalski's skills.
  `design/README.md` is the map. The design playbook gains the 2× close-up of every state, every
  theme at once, the whole job on the surface, and pulling each correction out as a rule the same
  day.
- **The introduction and a guide:** `README.md` and `guide/` (eleven chapters).
- **Every diverged copy folded in:** adapters for HomeForm and MetalForm, the others refreshed from
  their repositories; a repository's own playbooks and design chapters live in `projects/<app>/`
  and install as `project/`. `audits/consolidation-2026-12-10.md` records what each copy had.
- **The installer** installs `projects/<app>/`, has `--list`, names the first differing file on
  `--check`, and has tests (`node --test test/install.test.mjs`). `scripts/check.mjs` checks the
  source: every named file exists and is reachable from `SKILL.md`, no product paths in the core,
  no long dashes, no unknown dials.
- **An audit of Foundation's design language** (`audits/foundation-design-language-2026-12-10.md`),
  whose twelve general rules are `skill/design/language.md`.
- `skill/principles.md` is replaced by `skill/principles/`. `UPSTREAM.md` pins the three sources.
- Not done: Control has no jstack reader yet (the README describes one); the contract for it is
  in the consolidation record. `statechart` needs TLC or Lean installed to draw. `watch-pr` is
  described in `harness.md`, not shipped.


## 1.0.0 (2026-12-07)

The first central version. Before it, Control, Vision, Foundation and Creation each carried their
own copy.

- One core for every repository, with the repository's own rules in `project.md`.
- `SKILL.md`: a table for picking the playbook; "stand on green" before the first edit; new
  non-negotiables (one source for each thing, what was not measured is absent, a pin is not an
  output, write the decision before the restyle); a section on parallel work; what to do when the
  person corrects the work.
- `playbooks/design.md`: Foundation's ten steps and Vision's fence, inventory of jobs, seven scores
  and before-and-after comparison, in one run of twelve steps.
- `playbooks/model.md`, `model/mechanics.md`, `model/detail.md`, `model/finish.md`: new. The general
  form of AirformDataRoom's mechanics and figures skills and Vision's CAD detailing.
- `playbooks/improve.md`: new. The general form of Vision's `vision-improve`.
- `principles.md`: nine added (one source many outputs, work the claim a second way, grade every
  number, score before and after, ratchet do not remind, write the standard before the sweep, plan
  the second pass, stop at diminishing returns, land where the person looks).
- `design/`: Foundation's eight chapters, unchanged but for `project.md` moving up a level.
- Dials, a manifest, an installer with `--check`, and adapters for five repositories.
