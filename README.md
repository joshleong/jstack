# jstack

One engineering and design skill for every Form Industries repository. An agent working in
Control, Vision, Foundation, Creation or AirformDataRoom follows the same steps, holds the same
non-negotiables and proves its work the same way; only the gates and the rules differ by
repository.

It began as an adaptation of [pstack](https://github.com/cursor/plugins/tree/main/pstack) (Lauren
Tan, MIT). By December 2026 four repositories each carried their own diverged copy, and the best
ideas (Foundation's design chapters, Vision's scores and its improvement loop, AirformDataRoom's
mechanism sweeps, Creation's ratchets) each lived in one place. This repository is the one source.

## How it is built

```
skill/                 what an agent reads; installed as .claude/skills/jstack
  SKILL.md             start here: pick a playbook, the non-negotiables, gates, parallel work
  principles.md        the named principles the playbooks cite
  writing.md           how replies, docs and commits are written
  playbooks/
    feature.md         new or changed behaviour
    cleanup.md         the same behaviour in less code
    design.md          how a surface looks, reads and handles
    model.md           CAD, mechanisms, twins, figures
    improve.md         one measured improvement per run
  design/              the taste: taste, critique, cards, panels, flow, floor, guides, play
  model/               the craft: mechanics, detail, finish
projects/              one adapter per repository, installed as project.md
dials.toml             the numbers the playbooks run on
jstack.toml            the manifest: version, playbooks, and what each project gave
install.mjs            writes the skill into a repository
LESSONS.md             the evidence each rule came from
```

Three layers, kept apart:

1. **The core** (`skill/`) is the same everywhere. It never names a file in a product repository.
2. **The adapter** (`projects/<name>.md`) is the one file that differs: that repository's rules,
   layers, gates, tokens, model checks and records. It outranks the core.
3. **The dials** (`dials.toml`) are the numbers: how many look-and-fix rounds, what score ends a
   design pass, how finely a mechanism is swept. The core's text names a dial as `{{look_rounds}}`
   and the installer writes the value in.

`LESSONS.md` says where each rule came from: the practice that was present when a project's work
went well, or the failure a rule now stands against.

## Install it into a repository

```sh
node install.mjs C:\Dev\Vision --project vision
node install.mjs C:\Dev\Vision --project vision --check   # writes nothing; exit 1 if it differs
```

It replaces `<repo>/.claude/skills/jstack` (and `.agents/skills/jstack` where that folder exists)
and writes a `VERSION` file with the version and two digests: what it was installed from, and what
was written. Nothing is fetched and nothing is committed: review the diff in that repository and
commit it there by that repository's rules.

A new repository: copy `projects/_template.md` to `projects/<name>.md`, fill it in, install.

## Change it

Never edit an installed copy. `VERSION` makes a local edit visible, and the next install would
remove it.

- **A rule for one repository** goes in its adapter, `projects/<name>.md`.
- **A rule for every repository** goes in `skill/`, with a line in `LESSONS.md` saying what it came
  from and a line in `CHANGELOG.md`. Raise `version` in `jstack.toml`.
- **How much checking a pass does** is a dial. Edit `dials.toml`, or press − and + in Control.
- **The owner's review** is the best source of a rule: his words go into the project's design
  document, dated and quoted, and their general form comes here.

Then install again into each repository.

## See it in Control

Control → Agents → jstack draws this repository: the playbooks, the dials with a − and + each,
what each project gave, and for every registered project whether its installed copy is current,
behind, edited or hand-written. Beside each it shows what was measured from that project's own
commits: the share whose subject says fix, revert, WIP or checkpoint, before and after the
project adopted the skill. That is a count of words in commit subjects, shown as one; it says
whether rework fell, not why.

```sh
control jstack            # the same, as text
control jstack dial look_rounds 4
```

Register this checkout in `control.toml`:

```toml
[jstack]
path = "jstack"
```

## Credits

- pstack, Lauren Tan, MIT: the shape of the skill, the playbooks and the principles
  (`LICENSE-pstack`).
- tasteskill, leonxlnx: the method of the design playbook (decide in writing, measure, judge from
  a picture). No text or code of it is here.
- AnyMachine, apekshik, MIT: the method of the mechanism checks. No code of it is here.
- anatomy, wheresryan22: the drawing craft the figure rules follow. No code of it is here.
- The taste chapters are Josh Leong's own preferences, from his earlier work and his reviews.

This repository is private to Form Industries. No licence is granted on its own text.
