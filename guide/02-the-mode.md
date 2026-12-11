# Route work through `/jstack`

`/jstack` is the front door. You give it a goal; it matches one of twenty-six playbooks, copies
that playbook's steps into the session's task list, and calls the other skills as the steps need
them. In this chapter you learn what a good prompt looks like, and how little of one you need.

## What happens to your prompt

```text
your prompt
  -> /jstack
       1. restate the goal; name the smallest change that meets it
       2. read project.md and the rules it points to (they outrank the skill)
       3. read the principles index
       4. match the task:
            a read-only question ............. Investigation
            a defect ......................... Bug fix
            new or changed behaviour ......... Feature
            same behaviour, less code ........ Cleanup (in a fence) or Refactoring (across modules)
            a measured slowness .............. Perf issue
            how a surface looks or handles ... Design
            a shape in space ................. Model
            "make it better", no target ...... Improve (picks one of the above)
            large, unattended or no match .... figure-it-out
       5. copy the playbook's steps into the task list, verbatim
       6. stand on green: run the base checks before the first edit
       7. work the steps; start workers from briefs; prove it on the real thing
       8. reply: what changed, the principle behind each decision, the gates and their output,
          what was not checked, what waits on you
```

Those are the common routes. There are also playbooks for hillclimbing a metric, diagnosing a
live symptom or a captured trace, prototypes, visual parity, authoring and evaluating skills,
autonomous runs, opening a PR, babysitting a PR to merge-ready, shipping a verified stack,
running a queue on autopilot, session pickup, pausing safely, multi-phase plans and worktree
cleanup. The [playbook folder](../skill/playbooks/) has the full set, and the mode's rules are in
[`SKILL.md`](../skill/SKILL.md).

Some work runs two playbooks. A feature that draws something runs **Design** for the part that is
drawn and **Model** for the part that has geometry. A cleanup that turns up a bug writes it down
where `project.md` says, splits it out, and lands the cleanup first.

## Say the goal, not the ceremony

You do not write a spec. You say what is wrong or what you want, plus anything you already know
that saves the agent time:

```text
/jstack a person who joins a board late sees the wires before the cards they connect. repro
first, then fix and verify with a second session.
```

That is a **Bug fix** prompt. "repro first" is a real constraint, not politeness, and the playbook
honours it. Watch the task list fill with the Bug fix steps.

## What goes in a prompt

A useful prompt carries up to five things, each a sentence:

- **The goal.** What is wrong, or what you want.
- **The done check.** It must be able to pass or fail. "Make it better" and "work on it for an
  hour" are not checks.
- **The proof you want to see.** The real command output, a recording of the drag, the stored
  row, a picture at 260 px in night, a before-and-after number.
- **What you already know.** A symptom, a repro step, a log line, a board id. It saves a search.
- **The real constraints.** "repro first", "don't change any code yet", "zero behaviour change",
  "the board schema does not change", "let me review before proceeding" each change what the
  agent does.

One prompt with all five:

```text
/jstack the table card drops its last row when a 60k-row CSV is imported since yesterday's
merge. repro first with that file, then fix. done means all 60,000 rows are on the card and in
the stored board. show me the counts before and after.
```

Two things are worth leaving out:

- **The how.** Say what to achieve and leave the agent room to find a better path than the one
  you would pick. The same goes for a list of skills (see the pitfall below).
- **Your theory of the cause, at first.** A stated guess narrows the search to wherever you
  pointed. Let the agent restate the problem before you share your hunch.

For a noisy report, a long thread or a vague bug, make the restatement the first step:

```text
/jstack read this thread. restate the underlying issue in your own words, in plain english.
don't change any code yet.
```

A misreading shows up in the restatement, before any code exists. Correct it there, and it costs
one message instead of one wrong fix. For the restatement alone, with no playbook, name
**in-your-own-words** (`../skill/skills/in-your-own-words.md`).

When you are unsure a prompt is aimed right, run **sharpen** on it before you send it:

```text
/jstack sharpen: add snapping to the section grid.
```

The agent says what a top practitioner would do that you did not ask for, the rawest material
they would start from, the methods and tools they would use, and what other than you or the agent
would show the result is right. Then it rewrites your prompt to ask for exactly that, deeper but
not bigger. The rewrite asks the agent to prototype any choice an experiment can settle and leaves
product and preference choices to you. It does not do the task. Read the rewrite, then send it.

When you cannot name what you are after, run **reframe** on your own words and files first:

```text
/jstack reframe: the inspector saves some fields as you type and others only on close, and people
lose edits when another person is on the same card.
```

You get 8 to 12 expert terms (here likely "optimistic update", "field-level merge", "dirty
state", "presence") ranked by how much each would change what you build, each tied to the part of
your description it names and to a real project whose link the agent checked. It borrows terms
from 2 or 3 neighbouring fields that solved the same problem under other names, says where each
analogy breaks, and rewrites your description in the new words. Send the rewrite, or sharpen it.

## Follow up short

When the conversation already carries the context, the prompt shrinks to almost nothing:

```text
do it
```

```text
continue
```

```text
keep going until the e2e is green
```

Short works because the playbook holds the structure and `/jstack`'s text is still in the
conversation. Your words carry the intent; the skill carries the rigour. After a compaction,
invoke `/jstack` again.

## Switch tasks with "new task"

A long conversation accumulates context from the last task. When you change subject, say so:

```text
/jstack new task. find out why a viewer's cursor still shows after they leave the board. don't
change any code yet.
```

"new task" makes the mode match again instead of continuing the last playbook. "don't change any
code yet" pins this one to **Investigation**. Without those two phrases, a mode in the middle of a
Feature tends to treat your question as the next feature step.

## Give parallel work its own worktree

Several agents against one checkout fight over the working tree, the ports and the build output.
Our repositories paid for this: Foundation has 24 commit messages that appear twice and a commit
whose subject is taking back another session's uncommitted lines; Vision sessions committed each
other's files. The mode's rules for parallel work (`SKILL.md`, "Parallel work") are:

- Work in your own worktree or branch, never the checkout another session is editing.
- Stage by path. Never `git add -A`. Files you did not change stay untouched even when they show
  as modified.
- Generated and shared files (generated types, the project log, the board) are written once, at
  the end, by the lead.
- One heavy run at a time on a machine: a build, a test suite, a capture, a solve. Take the lock
  `project.md` names if it names one. Two end-to-end suites on one machine need their own ports
  and data.

Ask for a worktree up front when the base matters:

```text
/jstack new task. branch off main in a fresh worktree, then port the reconnect fix there.
```

A worker started with `isolation: "worktree"` gets one automatically, cut from the remote's main
branch, not your local one. If your local main has commits the remote does not, the lead tells
the worker which commit to check out first, or the worker builds on a base without them. When its
branch comes back, the lead rebases it onto the current main and runs the gates again before
merging.

Worktrees cost disk. When it gets tight:

```text
/jstack what's eating my disk? prune the worktrees that are safe to prune.
```

The **Worktree cleanup** playbook (`../skill/playbooks/worktree-cleanup.md`) classifies every
worktree by merge state, uncommitted work and which sessions still touch it, deletes only what
that evidence clears, and stops for your word on anything that holds uncommitted work.

## Leave it running

When you step away, say what done means and go:

```text
/jstack i'm stepping away. keep going until the migration check reports zero old callers. log
your decisions. don't push.
```

Work you will review later routes through **figure-it-out** (`../skill/skills/figure-it-out.md`),
which designs the run's phases and keeps a **show-me-your-work** decision log.
[Run work while you sleep](./07-overnight.md) has the whole contract.

## What waits for you

jstack decides reversible things itself and tells you why: an edit, a local commit on a feature
branch, a test, a prototype, a worktree. These wait for your word, whatever the prompt's tone:
pushing, merging, opening or landing a PR, releasing, deleting data, messaging anyone, and
anything paid. `project.md` may be stricter: in Foundation a push to main is a desktop release and
the plan board's push writes public issues, so both wait. "Don't ask me before committing" in a
prompt pre-answers the commit; it does not pre-answer the push.

**Pitfall:** do not list skills in your prompt ("use architect, then arena, then interrogate").
The playbook already sequences them, and a hand-written sequence usually reorders or drops steps
the playbook would have kept. Name a skill only to override one specific choice.

Next: [Understand the code](./03-understand.md).
