# Design the change before you write code

This chapter is about software design: types, boundaries, modules, formats. How a surface looks
and handles is [chapter 11](./11-interface-design.md).

One attempt at a hard design locks in the first shape the model thought of. **architect** settles
types and boundaries before implementation. **arena** runs several attempts at the same brief and
grafts the best parts together. **interrogate** has other models try to break the result. When the
job is coverage rather than synthesis, **swarm** fans out slices or races and aggregates the
results.

The two most common design mistakes are taking the agent's first design and polishing a plan that
no code has tested. This chapter fixes both. You plan through code: prototypes answer the open
questions, a README or tutorial sets the target, and the written plan comes last.

## Settle the shape with **architect**

```text
/jstack architect the undo stack for section moves before any code. i care most about how
callers use it.
```

**architect** (`../skill/skills/architect.md`) first traces every system the change touches. Then
it sketches two different shapes, each with types, signatures and module boundaries, and picks
the one where each piece of state has one owner, each task has one way to do it, and callers need
to know least. For a large or contested design it runs **arena** instead of sketching alone. If
you want to see the design before any code, say so.

The first question it answers is the data shape, because jstack's first non-negotiable is "name
the data shape before the logic": a state machine over loose booleans, a table over a branch
ladder, a type over repeated shape assumptions. A shape lives once, in the layer `project.md`
names for it. In a repository with one board schema, a new card kind is a change to that schema
first and a component second.

The design is not sacred once code starts. If the same workaround keeps coming back, **architect**
redesigns instead of patching around it (**Redesign from First Principles**).

## Fan out attempts with **arena**

```text
/jstack arena: take my prompt verbatim. i want to compare their proposals with yours.
```

**arena** (`../skill/skills/arena.md`) is the general tool underneath. N workers attempt the same
design or code brief in parallel, each in its own worktree or folder. A read-only judge scores
every candidate against a rubric; when a ChatGPT or Gemini seat is signed in, the judge is from a
different vendor than the candidates, and when none is, the lead picks the base itself and says
so. The lead reads each candidate end to end, picks a base, grafts in the best ideas from the
others, and verifies the result.

```text
one brief
  -> panel (Opus seats, plus ChatGPT / Gemini where signed in)
       candidate 1   candidate 2   ...   candidate N
  -> judge from another vendor, or the lead if none can run
  -> pick a base
  -> graft the best parts of the others
  -> verify
```

The panel comes from what **setup** wrote; adjust it per task. Ask for more candidates when the
decision matters, fewer when it does not:

```text
/jstack arena the file format for kept grids, 5 candidates. it is expensive to change later.
```

## Cover slices and races with **swarm**

```text
/jstack swarm every e2e spec in the client, one worker per spec, one report.
```

**swarm** (`../skill/skills/swarm.md`) fans N workers across independent slices, coverage
matrices, review lanes, exploration partitions or declared race arms. Each worker gets its own
scope and check and reports `PASS`, `ISSUES` or `BLOCKED`. The lead waits for all of them and
returns one compact report with any gaps or dropouts.

Reach for it when parallelism buys coverage or lets independent checks race. **arena** gives every
worker the same brief, then picks a base and grafts. **swarm** covers slices, or runs a race with
the selection rule declared up front, without the grafting. Mind the machine: one heavy run at a
time. Twenty workers each starting a dev server and an end-to-end suite on one computer measure
the computer, not the code; give the swarm a lock or ports and data of its own.

## Break it with **interrogate**

```text
/jstack interrogate the whole branch, skeptically. no nitpicks unless it is a real bug or
regression.
```

**interrogate** (`../skill/skills/interrogate.md`) gives the change and its intent to adversaries
on the configured models, and each tries to break it with a run against the real code. Different
adversaries find different failures. A finding survives only when rerunning its command shows a
failure that breaks the intent. The report lists every verified finding with the adversaries that
found it, then what each adversary dropped and why, and applies nothing.

Read the dropped list too. You can override the verdict. Claude Code's built-in `code-review`
skill can sit on the panel as one more seat; it does not replace the run-it-or-drop-it rule.

## Prototype instead of debating

Never take the first design. Ask for a few, and pick from evidence you can see:

```text
/jstack prototype three ways to show a wire's direction: an arrowhead, a travelling dash, a
gradient. put them behind one switcher on the design page and send me pictures and a recording.
```

The **Prototype** playbook (`../skill/playbooks/prototype.md`) builds throwaway sketches in a
scratch folder, puts the variants behind one switcher, drives each one and captures pictures or
timings. It works for behaviour and algorithms too: two merge strategies replayed against the same
recorded session of two people is a prototype. Prototypes are planning with code. They let the
agent answer its own open questions by running something instead of asking you, and they leave
room for an option you would not have thought of (**Exhaust the Design Space**).

The same idea scales up. Pair **architect** with prototypes and keep a review gate:

```text
/jstack we need rate limiting on the agent tool routes. architect it first, answer open questions
with prototypes. let me review before proceeding.
```

Do not spend adversaries on an abstract plan. **interrogate** drops every finding a run does not
prove, so a plan with no code behind it gives them little to break. Let prototypes settle the
questions, then review what got built.

## Write the README first for shared code

For a package or an API other code will use, start with the document a user would read:

```text
/jstack write a tutorial for how a card component would use the new port geometry module, first.
then teach me why it beats what we have.
```

Writing the tutorial first forces the caller's view. You describe the API to a hypothetical user
and work back to the implementation, and the document becomes a target the agent checks its own
work against. Name **technical-writing** (`../skill/skills/technical-writing.md`) when the
document itself matters, so a tutorial stays a tutorial instead of drifting into reference.

## Plan after the design settles

jstack has no planning skill, on purpose. When you do want a written plan, ask once the design has
settled:

```text
/jstack turn this design into a plan. small verifiable PRs, each with its own proof.
```

The **Multi-phase plan** playbook (`../skill/playbooks/multi-phase-plan.md`) settles remaining
open questions by prototype, then writes one section per PR, each ending in proof that the change
works. A passing test suite alone is not that proof. The plan is the deliverable: the playbook does
not implement it, and execution starts when you say go. Where the repository keeps a plan (a
board, a backlog), `project.md` says where, and the plan goes there as cards or rows, not as a new
document that will drift.

For a migration across many surfaces, state the bar, and write the standard first:

```text
/jstack plan moving every card type onto the new carrier and face chrome. write the standard and
its check first. small verifiable PRs, each with pictures at every width in day and night. the
result must match the current look exactly where the standard does not change it.
```

"Write the standard first" is **Write the Standard Before the Sweep**: AirformDataRoom wrote its
modern-web standard and its ratchet before the pass, and the pass landed as one commit whose
proof was before-and-after captures of 22 routes. "Match exactly" keeps the migration from quietly
fixing things on the way, which would make the old and new impossible to compare.

## How much design does a task deserve?

Most changes need none of this. A rough ladder:

- A small, finished change you are unsure about needs **interrogate** alone.
- A change that crosses function boundaries or moves ownership earns **architect**, which brings
  **arena** with it when the design is large or contested.
- A standalone decision where independent attempts help (a name, a format, an algorithm) is
  **arena** directly.
- A coverage matrix, a set of parallel checks, or a race with declared arms is **swarm**.
- An open question you could answer by running something (a layout, a timing, an approach) gets a
  prototype, not a debate.
- A contested design that is expensive to reverse (a stored format, the board schema, a wire
  protocol) gets **architect**, then **interrogate** before shipping.
- Work that spans several PRs gets a plan, written after the design settles.

`/jstack` already applies this ladder. Boundary-crossing work triggers **architect** on its own,
so you reach for these by name mainly when you want more or less scrutiny than the default.

Next: [Build and clean the change](./05-build-and-clean.md).
