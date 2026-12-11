# Make it yours

`/jstack` is one person's style, set on top of another's (pstack's). The playbooks, routing and
model roles underneath work as well with yours, and every repository bends the core through its
own adapter. This chapter covers a personal mode, capturing a session's lessons, fixing the
repository so agents stop repeating mistakes, pruning agent-facing prose, writing a repository's
adapter, turning the dials, changing the core, authoring a focused skill, and testing a skill
change before you trust it.

Start smaller than you think. Prompt plainly, watch where agents fail, and add a rule or a check
when the same failure shows up twice.

## Generate your own mode with **automate-me**

```text
/jstack automate-me
```

You do not describe your style: **automate-me** (`../skill/skills/automate-me.md`) reads it out of
your history. It mines your recent Claude Code sessions in this repository for repeated
preferences (how you like replies, delegation, verification, code, prose and process), then asks
you which patterns are really you. It drafts `.claude/skills/<your-name>-mode/SKILL.md` through the
**Authoring a skill** playbook, runs the draft through **unslop**, and prepares it from a worktree
so you review it like any other change.

Run it again when your habits drift:

```text
/jstack automate-me update my mode with everything since its last edit.
```

Update mode reads only the history since the skill last changed. It keeps rules you have not
contradicted, revises the ones with new evidence, and adds sections only for new patterns.

## Capture a session's lessons with **reflect**

Right after a task that taught you something:

```text
/jstack reflect. that took too long. capture what we learned so the next run doesn't repeat it.
```

**reflect** (`../skill/skills/reflect.md`) reads the transcript, keeps only lessons that would
change a future agent's work, and sorts them into Accepted, Rejected and Backlog. It waits for your
approval before anything changes. Because installed copies are never edited, an accepted lesson
becomes a proposed change in one of two places: the repository's adapter (`projects/<name>.md`),
when it holds for that repository only, or the core (`skill/`), when it holds for all. Approve a
proposal only if it would change a future decision. One strange session is an anecdote, not a
rule.

## When the person corrects the work

A correction from the owner is the most valuable input jstack gets. `SKILL.md` says what the agent
does with one: fix the work, then record the rule. The owner's words go into the project's design
or rules document, dated and quoted exactly, kept apart from the agent's reading of them. Their
general form is proposed to the jstack source. Foundation's guides chapter and Creation's rebuild
from the taste chapters both came this way. The skill grows from what the person says, never from
a guess at what they might.

## Fix the environment with **correct**

When you correct agents for the same mistake again and again, the fix belongs in the repository,
not in your next prompt. Rank the options by how well they hold:

1. Make the mistake impossible with architecture or a better data structure.
2. Block it with a type, or with a lint or CI check whose error names the fix.
3. Catch it with a test.
4. Write it down as a document or an agent rule. Nothing fails when an agent skips a rule, so
   this comes last.

Human review is not on the list. A reviewer who must catch the same mistake on every PR is the
problem this fixes. **correct** (`../skill/skills/correct.md`) does the work:

```text
/jstack correct agents keep writing hex colours and rgba() in components instead of tokens.
```

It reads recent commits, reverts, review comments and comments that explain workarounds, then
groups the mistakes into classes. A class counts once it has happened twice. It fixes the most
frequent classes one commit each, at the highest level that works, and proves each new check fails
on a real past mistake. It keeps a table in the repository's agent instructions pairing each rule
with what enforces it, so a rule nothing enforces shows up as a repeat. The reply lists each class
with its evidence, the level chosen, and why a higher level did not work.

The hex colour example has a known answer in our repositories: a test that fails on a raw colour
in a component, with an allow-list that may only shrink (**Ratchet, Do Not Remind**).

**reflect** and **correct** split the work. **reflect** improves skills from one session.
**correct** changes the repository so a mistake class cannot come back. Pair **correct** with
**architect** when the fix is a new boundary.

## Prune agent-facing prose with **no-prose**

```text
/jstack no-prose
```

**no-prose** (`../skill/skills/no-prose.md`) audits the agent-facing markdown in scope
(`CLAUDE.md`, `AGENTS.md`, `.claude/skills/**`, the adapter, architecture documents), encodes
mechanically enforceable claims as code, types, lints or tests, and deletes claims that code or
existing checks already enforce. If prose survives, it runs a three-arm blind ablation through
the **Eval** playbook and deletes text that misses the bar set before the run. It never edits an
installed jstack copy; a finding about jstack's own text becomes a proposed change to the source.

**correct** starts from recurring mistakes and encodes fixes. **no-prose** starts from the
documents and deletes what fails the ablation.

## Write the adapter

Each repository has one adapter, `projects/<name>.md` in the jstack source, installed as
`project.md`. It outranks the core, and it is where everything true of one repository lives: the
core never names a product repository's files, commands or people. Copy `projects/_template.md`
and fill each section short and literal:

- **Read first.** The rules file and area documents, in order.
- **Layers.** Where a shape lives, where it is served, where it is drawn. One owner per piece of
  state.
- **Rules that bind.** The invariants a change must hold, security and safety boundaries,
  person-only actions, what never enters the repository, what waits for the person (a push to
  main that is a release, a command that writes public issues).
- **Gates.** The commands, narrowest first, what each proves, and which is the release path.
- **Design.** The design document, the tokens and which token plays each role (ground, carrier,
  face, hairline, ink, type, space, corners, data, states, motion), the specimen page, the capture
  command, the widths and themes to capture, the rules a test enforces.
- **Model.** Where numbers live and how they are graded, the geometry checks, how a model is
  released. Left out when there is no geometry.
- **Instruments.** What **Improve** can run to measure the product.
- **Records.** The log, tracker, board, evidence folder and scoreboard.
- **Commits.** The message style, what each commit must pass, whether committing waits.
- **The jstack source.** Where the source checkout is and the install command.

Say how to drive the app: the core writes "the way `project.md` says to drive the app" wherever
pstack named a tool. A playbook or a design chapter only one repository needs (Foundation's plan
board, hosting a company app in a machine, its sections and tables chapters) goes in
`projects/<name>/`, installed as `project/`, and the adapter lists it. Keep the adapter readable: a
row that needs more than a few lines links to the repository's own document.

## Turn the dials

The numbers the playbooks run on live in `dials.toml`, one table each, with a `value`, a `min`, a
`max`, what it does and which playbook uses it: how many look-and-fix rounds a design pass takes,
the score that ends a pass early, the cap while a first-minute defect remains, how many times a
junction is magnified, how finely a control is swept, the fewest parts a hero model may have, and
how many improvement runs may stay on one subject or stall before the loop ends. The core names a
dial by its key, and the installer writes the value in, so an installed copy reads as plain
numbers.

Change a value in `dials.toml`, or press minus and plus in Control (it edits only the `value`
line), then install again into each repository. A dial changes how much checking a pass does; it
never switches a rule off. Nine sweep steps once passed a clash that twenty-one caught, which is
why `sweep_steps` has a floor.

## Change the core

Never edit an installed copy. `VERSION` makes the edit visible, `--check` reports `differs`, and
the next install removes it. A rule for every repository goes in `skill/`:

1. Write it in the file it belongs to, by `../skill/writing.md`.
2. Add a line to `LESSONS.md` saying what it came from: the practice present when work went well,
   or the failure it now stands against.
3. Add a line to `CHANGELOG.md` and raise `version` in `jstack.toml`.
4. Eval it (below) if it changes how agents behave.
5. Run `node scripts/check.mjs` and `node --test test/` in the source. The check fails on a file
   a skill names that does not exist, a file `SKILL.md` cannot reach, a product repository's path
   in the core, a long dash, or a dial with no entry in `dials.toml`.
6. Install into each repository and commit there.

## See it in Control

Control → Agents → jstack draws the source: the playbooks, the dials with minus and plus, what each
project gave, and for each registered project whether its installed copy is current, behind,
edited or hand-written. Beside each it shows the share of that project's commits whose subject says
fix, revert, WIP or checkpoint, before and after it adopted the skill. That is a count of words in
commit subjects; it says whether rework fell, not why. `control jstack` prints the same as text,
and `control jstack dial look_rounds 4` turns a dial.

## Author a focused skill

When you already know the workflow you want to capture:

```text
/jstack write a skill for verifying board migrations in this repository.
```

That matches the **Authoring a skill** playbook (`../skill/playbooks/authoring-a-skill.md`), which
writes the skill file with its description and links checked, and ships it through **Opening a
PR**. Agent-facing prose has a higher bar than prose for people, because an unhelpful sentence
becomes an instruction some future agent follows. Let the playbook hold that bar rather than
writing a skill freehand. A skill only one repository needs goes in that repository's
`.claude/skills/`; a playbook for jstack goes in `projects/<name>/` or `../skill/playbooks/`.

Two cases have their own generators. A skill that drives your app and proves behaviour is a
verification skill: **create-verification-skill** and **maintain-verification-skill**. A skill that
checks a property with a model checker, a proof or another verifier is a formal verification
skill: **create-formal-verification-skill** and **maintain-formal-verification-skill**.

## Write documents to a standard with **technical-writing**

```text
/jstack technical-writing review the SPEC changes.
```

**technical-writing** (`../skill/skills/technical-writing.md`) applies a layered standard on top of
`writing.md`, so a tired engineer understands the document on the first read. It picks the
document's mode first (tutorial, how-to, reference or explanation), then works sentence by
sentence: who does what, one thought a sentence, nothing readable two ways. Documents stay
readable: a table row or log entry is a few lines, and superseded text is removed, not stacked
under "third pass".

## Test a skill change blind

A skill edit affects every future session, so test it like the experiment it is. The same goes for
adopting someone else's skill.

```text
/jstack run the eval playbook on this change to the design playbook. same task for both
variants, candidates stay blind.
```

When a skill keeps missing and you know what it should do, change and test it in one task:

```text
/jstack make the cleanup playbook flag a guard removed from a permission path, and eval the
change.
```

Asking for the eval up front keeps the edit honest. A fix written from one bad session tends to
overfit it, and over many edits a skill drifts. The eval catches the drift before it ships.

The **Eval** playbook (`../skill/playbooks/eval.md`) is built around one failure, the observer
effect: an agent that knows it is being evaluated behaves differently. Candidate agents get an
ordinary-looking task in sanitised folders, never the words "eval" or "candidate", and never each
other's existence. One judge scores all outputs under neutral labels, and whether a candidate
followed the chain of files is graded from which files it actually read, not from what it claims.

Read every output yourself before accepting the verdict. If you disagree with the judge, suspect
the rubric before your judgment.

## Build a bot page with **make-bot-ui**

One situational skill: **make-bot-ui** (`../skill/skills/make-bot-ui.md`) builds a small page
whose buttons wake a bot over a webhook. A server on your machine holds the webhook's sender key,
so the key never reaches the browser or the conversation. It covers exposing the page on
Tailscale. Making the webhook and paying for anything stay yours to press.

**Pitfall:** do not edit a skill mid-task because it is misbehaving. Note it, finish the task, and
change the source in its own change. A skill edit tangled into feature work is invisible to review
and impossible to evaluate, and an edit to an installed copy is wiped by the next install.

Next: [Recipes and pitfalls](./10-recipes-and-pitfalls.md).
