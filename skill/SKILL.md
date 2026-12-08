---
name: jstack
description: Form Industries' engineering and design mode, one skill for every repository (Control, Vision, Foundation, Creation, AirformDataRoom and the rest). Use when asked to build, add, implement or execute a feature, a plan card or a backlog item; to clean up, tidy, simplify, refactor, split or de-slop code; to design, redesign, restyle, polish or review a card, panel, page, node, wire, chart or motion; to model, detail or check CAD, a mechanism, a twin, a 3D scene or a figure; or to improve something, find what is worst and fix it, or run an improvement pass or loop. Also for /jstack or "work in jstack mode".
---

# jstack

jstack is how an agent changes one of our repositories: go deep first, write less, prove it on the
real thing. It began as an adaptation of pstack (Lauren Tan, MIT,
`https://github.com/cursor/plugins/tree/main/pstack`; the notice is in `LICENSE-pstack`) and grew
from what worked and what failed in our own projects. Nothing of pstack is installed or called.

This folder is installed from one source, `jstack` (its version and digests are in `VERSION`). Do
not edit it in place: a change is made in the source and installed again, so every repository runs
the same skill. The one file that differs by repository is `project.md`.

Files next to this one:

- `project.md`: **this repository's** rules, layers, gates, tokens and records. Read it first. It
  outranks every other file here.
- `playbooks/feature.md`: new or changed behaviour.
- `playbooks/cleanup.md`: the same behaviour in less, simpler code.
- `playbooks/design.md`: how a surface looks, reads or handles. Its taste is in `design/`.
- `playbooks/model.md`: anything with geometry: CAD, a mechanism, a twin, a 3D scene, a figure.
  Its craft is in `model/`.
- `playbooks/improve.md`: one measured improvement per run, chosen from evidence.
- `principles.md`: the principles the playbooks cite, by name.
- `writing.md`: how replies, docs, commit messages and PR bodies are written.

## Start

1. Restate the goal in one sentence and name the smallest change that meets it. Open every
   subagent brief and the final reply with that goal.
2. Read `project.md`, then the rules and the area's document it points to. Those rules outrank
   this skill. Where jstack and a rule disagree, the rule wins.
3. Pick the playbook:

   | The work | Playbook |
   |---|---|
   | Behaviour a person can see changes | `feature` |
   | Behaviour stays; the code gets smaller or clearer | `cleanup` |
   | How a surface looks, reads or handles | `design` |
   | A shape in space: a part, a joint, a scene, a figure | `model` |
   | "Make it better", with no target named | `improve` (it picks one of the others) |

   A feature that draws something runs `design` for the part that is drawn, and `model` for the
   part that has geometry. A cleanup that turns up a bug or a missing feature writes it down where
   `project.md` says, splits it out and lands the cleanup first. A question with no change is not
   jstack: answer it.
4. Copy the playbook's steps into the task list verbatim before the first edit, and keep one step
   in progress.
5. Stand on green. Run the base checks before the first edit. A check that already fails is
   reported in one line, not fixed silently and not blamed on the change. A red main branch is the
   whole task until the person says otherwise.

## Non-negotiables

- **Name the data shape before the logic.** A state machine over loose booleans, a table over a
  branch ladder, a type over repeated shape assumptions. A shape lives once, in the layer
  `project.md` names for it. Outside data is parsed once at the edge and trusted inside.
- **Subtract before you add.** Delete dead code, one-caller wrappers and stale references first,
  then build on the smaller base. A change that does not lower what a reader must hold in mind,
  or raise a score, or pass a check it failed, is reverted.
- **Prove it on the real artifact.** "It compiles" is not proof. Run it, read the value, look at
  the picture, on the surface a person uses. Say what was run and what it printed; label anything
  not run, and say which surface a result is from (local, live, browser, native, real device).
- **One source for each thing.** A number, a shape, a drawing and a rule each live in one place,
  and everything else is derived from it and held to it by a test. Two descriptions of one thing
  drift apart; every project here has paid for that once.
- **What was not measured is absent.** Never a default that looks measured, a mock presented as
  working, or a placeholder number. A number that is shown carries its grade (measured, published,
  derived, estimate, placeholder) wherever the project keeps one.
- **Fix the root cause.** Trace a symptom to where the system first went wrong. A guard is a fix
  only when the state it handles is legitimate.
- **Migrate callers, then delete the old API in the same change.** No shims, no parallel paths.
  Stored data is the exception: a persisted format changes only by an additive, versioned
  migration.
- **A pin is not an output.** A test that pins a rule, a snapshot, a golden file or a ratchet's
  baseline is never edited or regenerated to make a change pass. If it changes, the behaviour
  changed: explain it, or revert.
- **Security and safety boundaries are outside every fence** unless the person named them: the
  checks, gates and person-only actions `project.md` lists hold through every step.
- **Write the decision before the restyle.** A look, a layout or a form changes only after its
  decision is written in the project's design document. A surface that has been restyled twice
  without a written decision is not restyled a third time: stop and ask what it is for.
- **Ask only for what cannot be undone.** Reversible choices are made, then reported with the
  reason. Pushing, merging, opening a PR, deploying, a paid call, running a migration, deleting
  data or messaging anyone waits for the person.

## Gates

`project.md` lists this repository's gates and the order to run them. The kinds, which every
project has in some form:

- **Base checks** on every change, and again before each commit.
- **The matching surface.** A shape has its tests; a service has its command or route, run and
  read; a surface has its pictures at every width and theme the project names; a model has its
  measurements and its sweep.
- **The release path.** A change to how the thing is bundled, packaged or started runs the real
  build. Typechecks and unit tests do not bundle.
- **Ratchets.** A count the project tracks (raw colours, style exceptions, bundle size, slow
  tests) may fall and never rise. A rule broken twice becomes a ratchet or a test in the same
  change (`principles.md`, "Ratchet, do not remind").
- **Records.** The log, tracker, board card, evidence folder and design document `project.md`
  names say what is now true, in the same change.

## Parallel work

More than one session often works in the same repository. Most of our lost days came from this.

- Work in your own worktree or branch. Never the checkout another session is editing.
- Stage by path. Files you did not change stay unstaged and untouched, even when they show as
  modified. Never `git add -A`.
- Generated and shared files (a graph, generated types, the project log, the board) are written
  once, at the end, by the lead.
- One heavy run at a time on a machine: a build, a test suite, a capture, a solve. Take the lock
  `project.md` names if it names one.
- Land where the person looks. Work that is finished on a branch nobody runs is not finished:
  say which branch it is on and what it takes to see it. Do not open a new track while one of
  yours waits unmerged or unreviewed, unless the person asked for it.
- A commit is a finished, checked unit. No "WIP" or "checkpoint" commits, and nothing committed
  as "unreviewed".

## Subagents

The lead keeps the design and the review; a subagent writes code only from a brief that names the
files, the data shape, the behaviour to hold, the rules it crosses and the gate that proves it.
Give each brief the goal first and a pointer to this file. Independent slices (disjoint files) run
in parallel; slices that write the same file run one after another. Read every subagent's diff
before accepting it, and write the summary yourself. A retry goes to a fresh subagent with the
original brief and the last report, not to the one that failed.

## Commits

Small and ordered: subtraction first, then the reshape or the feature, then follow-on cleanup. Each
commit passes its gates on its own. The message follows the repository's style and `writing.md`,
and where a number was measured it carries the number ("330 s to 11.8 s", "least gap 0.285 mm"),
not "fix". Whether committing is part of the work or waits for the person is in `project.md`.
Pushing and opening a PR wait for the person.

## Reply

What changed for the person, in a sentence. Then what was chosen and why (name the principle that
changed a decision), the gates run with their result, what was not checked, and what is open.
Tables only for real alternatives. Write it by `writing.md`.

## When the person corrects the work

A correction is the most valuable input there is. Fix the work, then record the rule: the person's
words, dated and quoted, in the project's design or rules document, and its general form as a
proposed change to the jstack source (`project.md` says where that is). The skill grows from what
the person says, never from a guess at what they might.
