# jstack

jstack is how an agent changes a Form Industries repository. One engineering and design skill
for every one of them: an agent working in Control, Vision, Foundation, Creation, AirformDataRoom,
HomeForm or the next one follows the same steps, holds the same non-negotiables and proves its work
the same way. Only the gates and the rules differ by repository, and those live in one file per
repository.

The stance is three lines long:

- **Go deep first.** Read the code, the record and the rules before the first edit. Name the data
  shape before the logic. Picture a surface before touching it.
- **Write less.** Subtract before you add. The smallest change that meets the goal, one decision
  in one place, and no is an acceptable answer to scope nobody needs.
- **Prove it on the real thing.** "It compiles" is not proof. Run the command, read the stored
  value, drag the card, look at the picture at every width in day and night, on the surface a
  person actually uses. What was not checked is said, not skipped.

The cost jstack exists to remove is rework. [`LESSONS.md`](./LESSONS.md) is the evidence, read
from five repositories' commit history in December 2026. Where work went well there was a count
that could only fall, a component built alone on a design page before any screen used it,
pictures before and after in a dated folder, a score on the same instrument both times, and the
owner's words quoted in the design document. Where it churned, a look changed six times in seven
weeks with no written decision, parallel sessions committed each other's files, finished work sat
on branches nobody ran, a release broke on a path the checks did not bundle, a polish loop ran 37
times in 8 days, and a budget was broken four times and then raised. Each of those now has a rule
in the skill that stands against it.

jstack began as an adaptation of [pstack](https://github.com/cursor/plugins/tree/main/pstack)
(Lauren Tan, MIT): its shape, its playbooks and its principles. By December 2026 the repositories
each carried their own diverged copy, and the best ideas lived in one place each: Foundation's
design chapters, Vision's scores and its improvement loop, AirformDataRoom's mechanism sweeps,
Creation's ratchets, HomeForm's map of pstack names onto Claude Code. jstack 1.0 made this
repository the one source. jstack 2.0 brings in the rest of pstack (every playbook, every skill,
every principle, at their full depth), a design skill for application interfaces adapted from
[impeccable](https://github.com/pbakaus/impeccable) (Paul Bakaus, Apache-2.0), and motion and
design engineering adapted from [Emil Kowalski's skills](https://github.com/emilkowalski/skills)
(MIT).

It runs on Claude Code, in the terminal and in the desktop app. Nothing of pstack, impeccable or
Emil Kowalski's skills is installed or called at run time: what jstack took from them is adapted
text in this repository, with a source line at the foot of each file.

## Install

jstack is installed into a repository by copying, not by a plugin:

```sh
node install.mjs C:\Dev\Vision --project vision
node install.mjs C:\Dev\Vision --project vision --check   # writes nothing; exit 1 if it differs
node install.mjs --list                                   # the adapters there are
```

`install.mjs` replaces `<repo>/.claude/skills/jstack` (and `<repo>/.agents/skills/jstack` where
that folder exists) with the contents of `skill/`, writes the repository's adapter
`projects/<name>.md` beside it as `project.md` (and `projects/<name>/`, where it exists, as
`project/`), copies the licence and notice files (`LICENSE-*`, `NOTICE-*`), writes each dial's
value into the text, and adds a `VERSION` file with the version
and two digests: what it was installed from, and what was written. `--project` defaults to the
repository folder's name in lower case. Nothing is fetched and nothing is committed: review the
diff in that repository and commit it there by that repository's rules.

`--check` writes nothing. It prints `current`, `differs` or `missing` for each target, names the
first file that differs, and exits 1 unless every target is current. Run it in a repository's own checks to catch an installed copy
that was edited by hand or left behind.

A new repository: copy `projects/_template.md` to `projects/<name>.md`, fill it in (see "Write a
repository's adapter" below), install.

The guide (`guide/`), this README and `LESSONS.md` stay in this repository. They are for people
and for whoever changes jstack; an agent at work reads only what is installed.

## Get started

Two steps:

1. Run `/jstack setup` once on a computer. **setup** (`skill/skills/setup.md`) finds the models
   your Claude Code can start, asks how much reasoning to spend, and writes your choice of model
   for each role (code, judgment, the review panels, the swarm workers) to
   `~/.claude/rules/jstack-models.md`, which Claude Code loads into every new session. It then
   looks for a way to prove the app's behaviour in this repository and offers once to make one.
2. Use `/jstack` whenever the work needs rigour.

New here? [The jstack guide](./guide/README.md) walks one real task from setup and prompting
through design, verification and an overnight run, and has a chapter that takes one interface
through the design playbook end to end. Stuck, or unsure which skill fits? Ask `/jstack help`
with your question: **help** answers, hands you a prompt to send, and starts nothing.

The rest is situational, and the mode runs it for you as the steps need it. Out of the box, code,
prose and judgment go to Opus at `xhigh`; mechanical edits, verifiers and swarm workers to Opus at
`high`; read-only search and bulk reading to an `Explore` agent or Sonnet; and no role runs above
`xhigh`. Fable runs only when you name it for a task, or after two Opus runs of
the same brief failed their check. ChatGPT (through the Codex CLI) and Gemini (through its CLI)
take a seat on a review panel only when that CLI is signed in on the machine. `skill/harness.md`
holds the whole map.

## Usage

Start a task with `/jstack`. It reads your request, picks a playbook, copies its steps into the
session's task list, and runs the other skills as the steps need them. Claude Code also starts it
on its own when a request matches its description ("clean up", "build", "redesign", "polish",
"make it better"), but typing it is the reliable way.

### Just use `/jstack`

This is the shortcut. Type it whenever the agent needs to do engineering or design work you would
otherwise have to check by hand:

```text
/jstack wires drift off their ports by a pixel or two after a section is moved and the board is
reloaded. repro first, then fix and verify on a real board.
```

```text
/jstack the inspector panel on a table card spills at 260 px and reads as one grey mass. picture
it day and night at every width, score it, fix it in order, and show me before and after.
```

```text
/jstack i'm going to bed. move every caller of the old sync client onto the new one in a fresh
worktree. done means zero old callers, the two-person e2e green, old client deleted. keep a
decision log. don't push.
```

When invoked it:

1. Restates your goal in one sentence and names the smallest change that meets it.
2. Reads `project.md`, the repository's adapter, and the rules it points to. Those outrank the
   skill.
3. Matches the task to a playbook and opens the task list with that playbook's steps, copied in
   verbatim.
4. Stands on green: runs the base checks before the first edit, and reports a check that already
   fails in one line instead of fixing it silently or blaming the change.
5. Routes to the other skills as the steps fire, and starts workers from briefs.
6. Replies in plain words: what changed for you, the principle that changed each decision, the
   gates run and what they printed, what was not checked, and what waits on you.

The rules, the routing and the autonomy line live in [`skill/SKILL.md`](./skill/SKILL.md).

Once `/jstack` is invoked, its text stays in the conversation for the turns that follow, so a
follow-up can be as short as `continue` or `do it`. After the conversation is compacted, or in a
new session, invoke it again. Say `new task` when you change subject, so the mode matches a new
playbook instead of treating your question as the next step of the last one.

`/jstack` works well with Claude Code's `/loop`, which wakes a prompt on an interval or at its own
pace. With a finish condition that can pass or fail, a loop can work for hours without losing
rigour. "Work on it for four hours" is not a finish condition.

<details>
<summary>The twenty-six playbooks</summary>

| Playbook | For |
|---|---|
| [Investigation](./skill/playbooks/investigation.md) | A read-only question. How does the sync server merge two people's moves, why was the port model built this way, are we sure. |
| [Bug fix](./skill/playbooks/bug-fix.md) | Reproduce a defect, root-cause it, and fix it with evidence from a run. |
| [Perf issue](./skill/playbooks/perf-issue.md) | Trace a measured slowness (a canvas that drops frames, a table that takes seconds to sort) and improve it against a baseline. |
| [Hillclimb](./skill/playbooks/hillclimb.md) | Sustained, scientific improvement of one metric against a target: one hypothesis at a time, before and after measurement, one commit per accepted win. |
| [Runtime forensics](./skill/playbooks/runtime-forensics.md) | Diagnose a live symptom (a leak, an idle CPU spin, a flicker in the viewport) from instrumentation. |
| [Trace forensics](./skill/playbooks/trace-forensics.md) | Diagnose a captured profiling artifact (a CPU profile, a performance trace, a heap snapshot). |
| [Feature](./skill/playbooks/feature.md) | New or changed behaviour, built from a named data shape, specimen first for anything drawn. |
| [Refactoring](./skill/playbooks/refactoring.md) | A behaviour-preserving change to structure or shape across module boundaries. |
| [Cleanup](./skill/playbooks/cleanup.md) | The same behaviour in less, simpler code, inside a stated fence and against a pin: dead code, one-caller wrappers, copied helpers, guards for states that cannot happen. |
| [Prototype](./skill/playbooks/prototype.md) | A throwaway sketch to settle a design or behaviour question cheaply, or an empirical fork by observing it. |
| [Visual parity](./skill/playbooks/visual-parity.md) | Pixel-exact equivalence between two implementations of one surface. |
| [Design](./skill/playbooks/design.md) | How a surface looks, reads and handles: picture it, score it, decide in writing, fix in order, picture it again. Its taste and craft are in `skill/design/`. |
| [Model](./skill/playbooks/model.md) | Anything with geometry: a CAD part, a mechanism, a twin, a 3D scene, an isometric figure. Say what it is, grade the numbers, predict, build, sweep, look, then the detail pass. Its craft is in `skill/model/`. |
| [Improve](./skill/playbooks/improve.md) | One measured improvement per run: measure, pick the weakest thing a person meets, score it before and after on the same instrument, teach the tools. Picks one of the other playbooks to do the work. |
| [Authoring a skill](./skill/playbooks/authoring-a-skill.md) | Writing or editing a skill file, jstack's own included. |
| [Eval](./skill/playbooks/eval.md) | Test how a skill or prompt change affects agent behaviour, blind. |
| [Babysit](./skill/playbooks/babysit.md) | Drive a PR or a stack to merge-ready: conflicts, review threads, CI. Never merges. |
| [Shipping](./skill/playbooks/shipping.md) | Verify a green stack independently, then land the contiguous verified run from the bottom, once the person has said to land. |
| [Autonomous run](./skill/playbooks/autonomous-run.md) | Drive a long task to its finish condition without stopping. |
| [Autopilot-full](./skill/playbooks/autopilot-full.md) | Run a queue of independent PRs to merged, one owner each, with a fresh verifier on every patch that would merge. |
| [Autopilot-stack](./skill/playbooks/autopilot-stack.md) | Autopilot-full without the merge: verified PRs for the person to review and land. |
| [Session pickup](./skill/playbooks/session-pickup.md) | Resume or take over a prior agent's work in flight. |
| [Pause safely](./skill/playbooks/pause-safely.md) | Suspend work cleanly so it can be resumed: a finished step, a note, nothing half-written. |
| [Multi-phase plan](./skill/playbooks/multi-phase-plan.md) | Work that spans phases or stacked PRs, written as a plan after the design settles. |
| [Worktree cleanup](./skill/playbooks/worktree-cleanup.md) | Reclaim disk by pruning merged or abandoned worktrees, gated on evidence that nothing in them is wanted. |
| [Opening a PR](./skill/playbooks/opening-a-pr.md) | Small ordered commits, a clean diff and a briefing-style body. The last step of the other playbooks when the person wants a PR; it waits for the person's word to push. |

</details>

A task that is large, cross-cutting, unattended, or that no playbook fits goes to
**figure-it-out** (`skill/skills/figure-it-out.md`), which designs a rigorous run for it.

### The skills

The mode runs most of these on its own when a step needs them (**why**, **architect**, **arena**,
**swarm**, **interrogate**, **unslop**, **no-comments**, **technical-writing**, **tdd**,
**benchmark-checklist**, **show-me-your-work** and the principles). The table is for when you want
one directly.

They are files inside the one installed skill, not separate slash commands. Name one after
`/jstack`, and the mode reads that file and follows it:

```text
/jstack how does a card's move reach the other people on the board? is there a round trip per
card when a whole section moves?
```

```text
/jstack interrogate this branch. no nitpicks unless it is a real bug or regression.
```

<details>
<summary>All the skills</summary>

| Skill | Use it when |
|---|---|
| [`/jstack`](./skill/SKILL.md) | Any non-trivial task. The default way in. |
| [help](./skill/skills/help/README.md) | You are new to jstack, or unsure which skill, playbook or principle fits. Finds out what you are trying to do, answers that part, and hands you a prompt to send. Runs only when you name it. |
| [setup](./skill/skills/setup.md) | You want to pick which models jstack uses for each role and how much reasoning they spend. Detects what Claude Code can start, writes the choice, and offers a verification skill once. |
| [in-your-own-words](./skill/skills/in-your-own-words.md) | You want the agent to play back your goal and the problem before it starts. Runs only when you name it. |
| [sharpen](./skill/skills/sharpen.md) | You want a prompt made deeper, not bigger, before you send it: what a top practitioner would do that you did not ask for, the raw material they would start from, their methods and tools, and an outside check that the result is right. Hands back the rewritten prompt, which asks the agent to prototype any choice an experiment can settle and leaves product and preference choices to you. Does not do the task. Runs only when you name it. |
| [reframe](./skill/skills/reframe.md) | You cannot name what you are building, so you cannot ask an agent for it clearly. Starts from your files and your own words; lists the two or three problems your description could be, with the sign that tells each apart; gives 8 to 12 expert terms ranked by how much they would change what you build, each tied to your words and to a real project whose link it checked; borrows terms from 2 or 3 neighbouring fields and says where each analogy breaks; rewrites your description. Runs only when you name it. |
| [how](./skill/skills/how.md) | You want a walkthrough of how a subsystem works now: the runtime flow, the key types, the parts that are not obvious. |
| [why](./skill/skills/why.md) | You want to know why something was built this way. Answers from the record (commits, PR discussions, the project's design document and decision records), cites what the authors wrote, marks its own inferences, and says what the record does not answer. |
| [recall](./skill/skills/recall.md) | You are starting or resuming work and want your recent context on a topic rebuilt from your own Claude Code sessions and the shared record, as a short current-state brief. |
| [ketchup](./skill/skills/ketchup.md) | You want what changed in this conversation since your last message, in plain words and small pictures, with every call waiting on you decidable from the reply alone. |
| [ketchup-video](./skill/skills/ketchup-video.md) | You want the **ketchup** catch-up as a short subtitled video of slides, with the calls waiting on you as text under it. |
| [blast-radius](./skill/skills/blast-radius.md) | You have a small-looking change and want to know what else it could break, with the one fact it is safe because of proven by running code. |
| [architect](./skill/skills/architect.md) | You are about to write code that crosses a function boundary and want the caller's usage, the types and the module shape settled first. |
| [arena](./skill/skills/arena.md) | You want N attempts at the same brief in parallel, then the best parts of each grafted onto one base. |
| [swarm](./skill/skills/swarm.md) | You want N workers across different slices or a declared race, then one aggregated report. |
| [interrogate](./skill/skills/interrogate.md) | You have a diff and want different models to try to break it, keeping only findings a run proves. |
| [figure-it-out](./skill/skills/figure-it-out.md) | No playbook fits, or the work is large or unattended. Designs a rigorous, auditable run for it. |
| [show-me-your-work](./skill/skills/show-me-your-work/README.md) | You want a reviewable decision trail: one row per decision in a TSV you can read in the morning. |
| [tdd](./skill/skills/tdd.md) | You are fixing a bug and there is a cheap local test path. The failing test first, then the fix. |
| [benchmark-checklist](./skill/skills/benchmark-checklist.md) | You ran a benchmark or measured a speedup or regression. Vets the number (limiter, tuning, errors, repeat runs, end-to-end relevance) before you report or act on it. |
| [create-verification-skill](./skill/skills/create-verification-skill/README.md) | The repository has no scripted way to prove the app's behaviour. Generates a repository-local verify skill with a feature map, and proves it once before handing it over. |
| [maintain-verification-skill](./skill/skills/maintain-verification-skill.md) | The verify skill's feature map has drifted from the app. One read per feature plus one live pass, at most one PR of proven corrections. |
| [create-formal-verification-skill](./skill/skills/create-formal-verification-skill.md) | Tests cannot reach the case that breaks a race, a retry, a state machine or a parser (two people moving one card, a reconnect mid-write). Verifies one property with the tool that fits and generates a repository-local skill to recheck it. |
| [maintain-formal-verification-skill](./skill/skills/maintain-formal-verification-skill.md) | Code the formal verification covers has changed since it was last checked. Updates the model or harness to match, reruns, and says whether each failure is drift or a bug. |
| [statechart](./skill/skills/statechart/README.md) | Someone who owns a behaviour needs to see it, not read a spec. Draws a checked TLA+ model or a Lean 4 proof as a Mermaid chart, marks each rule break or unproven gap, and gives the shortest path to each. |
| [teach](./skill/skills/teach.md) | You want to understand a change or a subsystem, not just have it summarised. Runs **how** and **why** and builds one plain explanation, picture by picture. |
| [reflect](./skill/skills/reflect.md) | A long task landed and you want the recipe captured as a proposed change to jstack or the repository's adapter. |
| [correct](./skill/skills/correct.md) | You keep correcting agents for the same mistake. Mines the history for mistake classes and fixes each at the highest level that holds (architecture, then types, lint and CI, then tests, with docs last), keeping a table of each rule and what enforces it. |
| [no-prose](./skill/skills/no-prose.md) | You want to cut agent-facing markdown. Replaces enforceable claims with code, types, lints or tests, deletes dead prose, and drops surviving text that fails a blind ablation. |
| [automate-me](./skill/skills/automate-me.md) | You want your own mode skill, drafted from how you have actually worked. |
| [make-bot-ui](./skill/skills/make-bot-ui.md) | You want a small page whose buttons wake a bot over a webhook, with the sender key held on a server and never in the browser. |
| [no-comments](./skill/skills/no-comments.md) | Strip comments before review. Starts the Comment Sicko role, fixes the findings it accepts at the root, and offers to encode a claimed constraint as a type, test or lint. |
| [unslop](./skill/skills/unslop.md) | You are cleaning up writing. Removes the tells of machine prose. |
| [bro](./skill/skills/bro.md) | You want the last message restated in plain human language, shorter, no jargon. |
| [technical-writing](./skill/skills/technical-writing.md) | Docs, design records, READMEs, PR descriptions, commit messages: a layered standard (Diátaxis, Google developer style, Simplified Technical English, Global English) on top of `skill/writing.md`. |
| [typescript-best-practices](./skill/skills/typescript-best-practices/README.md) | You are reading or editing TypeScript. Grounds **Type System Discipline** in syntax: discriminated unions, `unknown` at boundaries, exhaustive variants, schema-derived types. |

</details>

### All the examples

Mostly you type `/jstack` at the start of a task and let it route. A few skills you will reach for
by name.

<details>
<summary>All the examples</summary>

```text
bug fix:           /jstack a wire's end lands a pixel off its port after the section is moved and
                   the board reloaded. repro first, then fix and verify on a real board.
perf:              /jstack the canvas drops to 40 fps when a section with 300 cards is panned.
                   record a performance trace and tell me why.
hillclimb:         /jstack hillclimb first paint of a 2,000-card board under 800 ms on this
                   machine. one hypothesis at a time, keep only measured wins.
runtime:           /jstack memory climbs 30 MB an hour with an idle board open. instrument it and
                   find the owner. no fix yet.
feature:           /jstack let a person pin a column in a table card. the table's data shape stays
                   one schema. specimen first, then the board. verify by dragging.
refactoring:       /jstack move port geometry out of the card components into one module. zero
                   behaviour change. capture the board before and prove it is the same after.
cleanup:           /jstack clean up the sync server's session handling. fence it to that folder.
                   pin the behaviour first.
prototype:         /jstack prototype three ways to show who placed a card: a byline, a corner
                   mark, a hover. put them behind one switcher and send me pictures.
visual parity:     /jstack the panel's row height grew when the new tokens landed. the second
                   picture is right. fix it until it matches pixel for pixel.
design:            /jstack the table card's header reads as heavy as its rows and spills at 260
                   px. picture it, score it, decide in writing, fix it, picture it again.
model:             /jstack model the hinge on the cabinet door in the CAD viewport. parts list
                   and joints first, sweep every control, then the detail pass.
improve:           /jstack make it better. pick the weakest thing a person meets on the board and
                   prove the improvement on the same instrument.
multi-phase:       /jstack plan moving every card type onto the new carrier and face chrome.
                   small verifiable PRs, each with its pictures. show me the order first.
overnight run:     /jstack i'm going to bed. migrate every caller to the new parser in a fresh
                   worktree. done means zero old callers and the e2e suite green. keep a
                   decision log. don't push.
babysit:           /jstack check on pr 412. anything outstanding?
session pickup:    /jstack take over the export branch. read the decision log, find the resume
                   point, don't redo finished work.
figure it out:     /jstack i'm stepping away. move every route in the server onto the parsed
                   request type, keeping behaviour identical. i want to trust it when i'm back.
how:               /jstack how does a person's move reach the other seats? is there a round
                   trip per card when a section moves?
why:               /jstack why does a viewer's socket stay open after their seat is removed?
teach:             /jstack teach me how this PR changes reconnects. convince me it fixes the
                   cause, not the symptom.
recall:            /jstack recall my work on the table card from last week, then read this bug.
architect:         /jstack architect the undo stack for section moves before any code. i care
                   most about how callers use it.
arena:             /jstack arena the cache key format for kept grids, 5 candidates. it is
                   expensive to change later.
swarm:             /jstack swarm every e2e spec, one worker per spec, one report.
interrogate:       /jstack interrogate the branch. no nitpicks unless it is a real bug.
blast radius:      /jstack blast-radius this one-line change to the port hit area.
tdd:               /jstack tdd it
benchmark:         /jstack benchmark-checklist the 40% sort speedup before it goes in the PR.
formal:            /jstack create-formal-verification-skill for the move merge. two people
                   moving one card must converge.
unslop:            /jstack unslop the README changes.
reflect:           /jstack reflect. that took too long; capture what we learned.
correct:           /jstack correct agents keep writing hex colours in components.
no-prose:          /jstack no-prose
show-me-your-work: /jstack show-me-your-work catch me up on what you did last night.
automate-me:       /jstack automate-me
help:              /jstack help which skill should i use to review this branch?
```

</details>

## Workers and reviewer roles

`/jstack` runs in the conversation that receives it. That conversation is the lead: it owns the
playbook, the task list, the design and the review, and every agent it starts.

**A jstack worker** is any subagent started with the `Agent` tool whose prompt begins:

```text
Read <absolute path>/worker.md before anything else.
```

`worker.md` is what every spawned agent reads first. The rules of the mode live in a skill that
loads only from `/jstack`, so they reach another agent no other way: without that line a worker
holds none of the non-negotiables and drifts. The rest of the brief is the goal, the files, the
data shape, the behaviour to hold, the rules it crosses and the gate that proves it. A worker
writes code only from such a brief, decides reversible calls itself instead of asking, and reports
what it ran and what it printed. The lead reads every worker's diff before accepting it and writes
the summary itself. A retry or a fix round goes to a fresh worker with the original brief and the
last report.

How a worker is started in Claude Code (the full map is in `skill/harness.md`):

- `subagent_type: "general-purpose"` for a worker that writes, `"Explore"` for a read-only one
  (its brief also says "do not edit files", and the lead checks `git status` afterwards).
- `model` and `effort` on every call: `opus` at `xhigh` for code, prose and judgment, `opus`
  at `high` for mechanical edits, verifiers and swarm workers, `sonnet` for read-only search, or
  whatever **setup** wrote for that role.
- `isolation: "worktree"` when the worker must not share the lead's checkout. A worktree starts
  from the remote's main branch, not your local one: tell the worker the branch or commit to check
  out first.
- Workers run in the background and the lead is told when each finishes.

**A reviewer role** is a file in `skill/agents/`: a read-only reviewer with one job and a short
keep list. It is started the same way, with its own file as the first read (`Read <absolute
path>/agents/comment-sicko.md before anything else.`), because jstack's roles are installed inside
the skill, not as Claude Code agent types. Comment Sicko is the one pstack shipped: it reviews
comments it did not write, and you normally reach it through **no-comments**. The design skill
adds its own reviewers; the list is in `skill/agents/`.

A review panel (**arena**, **interrogate**, a design critique with more than one seat) runs one
worker per seat. Seats are Opus runs by default. A ChatGPT seat runs through the Codex CLI and a
Gemini seat through the Gemini CLI, only when that CLI is signed in on the machine; a seat that
cannot run is named in the reply, never faked with a second Opus run under another label.

## Principles

One file per principle in `skill/principles/`, indexed in `skill/principles/README.md` by group:
pstack's twenty-four (core, architecture, verification, delegation, meta) and ten of our own,
learned in our repositories (`LESSONS.md`). The mode reads the index at the start of a multi-step
task and the leaf file for any principle it applies; its reply names each principle that changed
a decision and the decision it changed. You do not invoke principles. You steer with their names: "subtract before you add",
"prove it works", "write the standard before the sweep" each redirect a run more precisely than a
paragraph.

<details>
<summary>All the principles</summary>

| Principle | Group | Rule |
|---|---|---|
| [Laziness Protocol](./skill/principles/laziness-protocol.md) | Core | Bias toward deletion and the smallest change that solves the problem. One decision in one place. |
| [Foundational Thinking](./skill/principles/foundational-thinking.md) | Core | Before writing logic, choose the core types and data structures, sequence scaffold before feature, and ask what concurrent actors share. Get the data shape right so the code that follows is obvious. |
| [Redesign from First Principles](./skill/principles/redesign-from-first-principles.md) | Core | Design a new requirement in as if it had been a foundational assumption from the start, instead of bolting it on. |
| [Attack the Premise](./skill/principles/attack-the-premise.md) | Core | When two or more fixes that share one premise have failed the same gate, write the premise down and test it directly before another fix that assumes it. |
| [Subtract Before You Add](./skill/principles/subtract-before-you-add.md) | Core | Remove dead weight, redundant validators and stub references first, then build on the simpler base. |
| [Minimize Reader Load](./skill/principles/minimize-reader-load.md) | Core | Count the layers between question and answer and the hidden state a reader must hold; collapse one-caller wrappers, shrink mutable scope, split long entries. Documents too. |
| [Outcome-Oriented Execution](./skill/principles/outcome-oriented-execution.md) | Core | In planned rewrites and migrations, converge on the target architecture; do not keep intermediate states alive with throwaway compatibility code. |
| [Experience First](./skill/principles/experience-first.md) | Core | Choose the person's experience over implementation convenience; fewer finished features over more rough ones. |
| [Exhaust the Design Space](./skill/principles/exhaust-the-design-space.md) | Core | With no precedent, build two or three competing prototypes and compare them side by side before committing. |
| [Build the Lever](./skill/principles/build-the-lever.md) | Core | For any non-trivial work, build the tool that does or proves it (a codemod, a script, a generator, a check) instead of working by hand. The tool is what a reviewer reruns. |
| [Model the Domain](./skill/principles/model-the-domain.md) | Architecture | Encode the domain in a structure (a state machine, a typed model, a registry, a reducer, the right collection) instead of scattered conditionals. |
| [Boundary Discipline](./skill/principles/boundary-discipline.md) | Architecture | Guards at system boundaries, privacy and permission included; trust internal types; keep business logic pure. |
| [Type System Discipline](./skill/principles/type-system-discipline.md) | Architecture | Make illegal states unrepresentable, brand primitives, parse external data at the boundary, exhaust variants. A value not known is absent, never a default that looks real. |
| [Make Operations Idempotent](./skill/principles/make-operations-idempotent.md) | Architecture | Converge to the same end state however many times it runs and wherever the last run stopped. |
| [Migrate Callers Then Delete Legacy APIs](./skill/principles/migrate-callers-then-delete-legacy-apis.md) | Architecture | Move every caller and delete the old API in one wave; no compatibility layers. Stored data changes only by an additive, versioned migration. |
| [Separate Before Serializing Shared State](./skill/principles/separate-before-serializing-shared-state.md) | Architecture | When concurrent actors (agents and sessions included) might write the same file, branch, key or object, remove the sharing first; serialise only when one shared writer is a real invariant. |
| [Prove It Works](./skill/principles/prove-it-works.md) | Verification | Before declaring done, verify against the real artifact on the surface a person uses: run it, read the value, look at the picture. Not a proxy, a self-report or "it compiles". |
| [Fix Root Causes](./skill/principles/fix-root-causes.md) | Verification | Trace each symptom to the first place the system went wrong and fix it there. A guard is a fix only when the state it handles is legitimate. |
| [Sequence Work into Verifiable Units](./skill/principles/sequence-verifiable-units.md) | Verification | Small units that each end in a check, verified before the next, ordered so the sequence of commits and PRs proves itself. |
| [Test Behaviour, Not Implementation](./skill/principles/test-behavior-not-implementation.md) | Verification | Assert what callers can observe, so the test fails when that behaviour breaks and survives a change to the internals. A pinned test is never edited to make a change pass. |
| [Explain the Number](./skill/principles/explain-the-number.md) | Verification | Before you trust, report or act on a measured number, name what limits it and rule out that it measured something else. Change the state and check the number moves. |
| [Guard the Context Window](./skill/principles/guard-the-context-window.md) | Delegation | Route bulk reading and output to subagents; the lead keeps the conclusion, not the payload. |
| [Never Block on the Human](./skill/principles/never-block-on-the-human.md) | Delegation | On reversible work, proceed and present the result. Pushing, merging, deleting, messaging and spending wait for the person's word. |
| [Encode Lessons in Structure](./skill/principles/encode-lessons-in-structure.md) | Meta | An instruction written twice, or a defect that got past an instrument that could have caught it, becomes a type, lint, check, test or script in the same change. Text is the last resort. |
| [One Source, Many Outputs](./skill/principles/one-source-many-outputs.md) | Ours | One description of a thing produces every view of it (the drawing and the solid, the type and the validator, the readout and the caption), and a test holds them together. |
| [Work the Claim a Second Way](./skill/principles/work-the-claim-a-second-way.md) | Ours | A test that repeats the code's own arithmetic proves nothing. Check against an outside oracle, a hand calculation, a conserved quantity or both ends of a range. |
| [Grade Every Number](./skill/principles/grade-every-number.md) | Ours | Measured, published, derived, estimate and placeholder are different things. A number says which it is, and a derived number is computed from its sources, not typed. |
| [Score Before and After](./skill/principles/score-before-and-after.md) | Ours | A quality being improved gets a score or a check first, and the same captures, checks and files are used afterwards. |
| [Ratchet, Do Not Remind](./skill/principles/ratchet-do-not-remind.md) | Ours | A rule broken twice gets a check that fails without it; a count that should fall gets a baseline it may not rise above. |
| [Write the Standard Before the Sweep](./skill/principles/write-the-standard-before-the-sweep.md) | Ours | A change across a whole application starts with the written rule and its check, then lands as one pass proven before and after. |
| [Plan the Second Pass](./skill/principles/plan-the-second-pass.md) | Ours | The first pass at anything that must look or read as real is plainer than the reference. The second pass is in the plan, not a repair. |
| [Stop at Diminishing Returns](./skill/principles/stop-at-diminishing-returns.md) | Ours | When passes stop moving the score, stop and hand the next step to the person, not another polish pass. |
| [Land Where the Person Looks](./skill/principles/land-where-the-person-looks.md) | Ours | Finished means visible on the branch and the surface the person runs. |
| [No Is an Answer](./skill/principles/no-is-an-answer.md) | Ours | Asked whether to do something, or shown an approach, give your real judgment. If an addition does not earn its place, say so. |

</details>

## The design skill

jstack designs application interfaces: desktop and web apps, canvases of cards and wires, panels
and inspectors, tables, editors, dashboards, CAD and 3D viewports. Landing pages, heroes,
marketing copy and brand font pairing are left out on purpose. A model left alone draws the
average of every interface it has seen; the design skill exists so that each look is a decision
written down before it is built, the rules are measured, and the result is judged from a picture.

The run is the **Design** playbook (`skill/playbooks/design.md`). The material it reads is in
`skill/design/`:

- **The taste chapters.** Josh Leong's own preferences, from his earlier work and his reviews:
  `taste.md` (the whole stance, and the table of tells that a model drew it), `cards.md`,
  `panels.md` (panels, studios, drawers and lists), `flow.md` (ports, wires, tags, carriers),
  `floor.md` (the isometric floor), `guides.md` (a line that shows while something is adjusted),
  `play.md` (weight, places, delight). They name roles, never a repository's tokens: `project.md`
  maps each role to the repository's own.
- **Craft for application UI, adapted from impeccable** (`craft/`), each file turned from web
  pages to working tools and starting with when to use it:
  `shape.md` (deciding what a surface is before drawing it: asks, decides, writes a short brief,
  no code), `layout.md` (order, grouping, density, alignment), `type.md` (interface type: label
  and value weights, figures that do not jump), `colour.md` (what each hue means, contrast, night
  that is not an inversion), `states.md` (empty, loading, error, offline, unknown, a 200-character
  name, ten thousand rows, no right to act), `words.md` (buttons, errors that name the fix, empty
  states), `data.md` (numbers a person reads and acts on: source, unit, precision), `components.md`
  (when a repeated thing becomes a component, and a value the tokens lack), `adapt.md` (narrow
  windows, split panes, zoom, touch and pen, native shells), `first-use.md` (the first minutes,
  and finding things later), `less-and-more.md` (distil, quieten, make one part bolder, delight,
  each judged for a tool used all day) and `performance.md` (a press that answers late, a list
  that hitches). impeccable's web-site material (landing pages, persuasion, brand worlds, font
  pairing) is not carried over.
- **Motion and design engineering, adapted from Emil Kowalski's skills** (`motion/` and
  `engineering/`): `principles.md` first (when to animate and when not; nothing on a keyboard
  shortcut animates), `standards.md` (the exact curves, durations and springs to cite),
  `vocabulary.md` (the name for a motion described loosely), `animate.md` and `recipes.md`
  (building one: an entering panel eases out from where it was opened), `gestures.md` (a card
  picked up and thrown, a wire drawn from a bay, a panel pulled open), `interrupt.md` (every
  animation can be interrupted), `choreograph.md` and its recipes (several parts answering one
  event), `performance.md` (what keeps motion on the compositor as the board grows),
  `layout-shift.md` and its catalogue (content that moves when the person did not move it),
  `review.md` (a strict review of motion code or captured motion; approval is earned) and
  `improve.md` (a ranked audit of every animation in a codebase).
- **The critique and its rubric** (`critique.md`). Passes made on pictures, never on code, one at
  a time: one second, squint, outlines, edges, type, icons, colour, trace a lane, and the rest.
  Each finding is one line: where, what is wrong, which rule. Then the surface is scored 1 to 10
  on seven things: answers its question, hierarchy, alignment, density, words, narrow widths,
  states. From impeccable's rubric come cognitive load (one focus, groups of four or fewer, one
  decision at a time, progressive disclosure), heuristic scores, personas, and a severity on each
  finding from P0 to P3. More than one seat can look at the same pictures, including a ChatGPT or
  Gemini seat where its CLI is signed in.
- **Design reviewer roles** in `skill/agents/`, started like Comment Sicko, so the agent that drew
  a surface is never the one that judges it.

The playbook's loop is: fence the surface and say the one question it answers; read the taste;
picture it before touching it, at every width and theme `project.md` names; critique and score
from the pictures; write the decisions (anatomy, grid, type roles, what colour means, what moves
and why) before any style; subtract first; build on tokens only, specimen first; fix in order
(what breaks use, then hierarchy and alignment, then density and words, then polish); measure by
hand on one card; picture it again as a stranger, compare, score again; use it with the mouse, the
keyboard and reduced motion in the running product; record it.

Three dials set how much looking a pass does:

| Dial | Value (range) | What it does |
|---|---|---|
| `look_rounds` | 3 (1 to 6) | Rounds of look-and-fix a design pass takes before it stops and says what is left. |
| `score_target` | 8 (6 to 10) | The score every one of the seven scores must reach before a pass may stop early. |
| `first_minute_cap` | 5 (3 to 7) | The ceiling on every score while a defect a person hits in the first minute (a spill, a cut-off value, a dead control) is still there. |

A change that raises no score and removes no finding is reverted. A surface restyled twice without
a written decision is not restyled a third time: the agent stops and asks what it is for.
[Chapter 11 of the guide](./guide/11-interface-design.md) walks one interface through the whole
loop.

## The model playbook

For anything with geometry: a CAD part or assembly in a viewport, a mechanism, a building or
station twin, a 3D scene, an isometric figure, a drawing. The run (`skill/playbooks/model.md`):

1. Say what it is before any geometry: the parts list, the joint of every moving part, the load
   path, the material and process.
2. Bring the reference, and tag every dimension taken from it (drawing, scaled, representative).
3. Numbers first, each graded (measured, published, derived, estimate, placeholder) in the
   project's one place for numbers. A clearance is derived, not typed.
4. Predict the numbers the finished model should give, so the build is checked, not just looked
   at.
5. Build each part as a real piece, around its own origin, placed from another part's interface.
6. One description makes every output: the solid, the section, the drawing, the bill of
   materials, the figure.
7. Give every joint one control from 0 to 1, with limits read off the mechanism over its whole
   travel.
8. Check by machine: the catalogue, the control sweep (each control through its range at
   `sweep_steps` steps, then pairs, then seeded random poses), the plan's clash sweep, the
   project's review.
9. Look at it: at the ends and middle of each control, in each theme, at the size people see it
   and magnified `zoom_check` times on every junction and bare face.
10. The second pass: detail (`skill/model/detail.md`, `skill/model/finish.md`), to at least
    `parts_floor` real parts on a hero model, then the sweep again.
11. Record it, released by hash.
12. Say where it falls short of the reference and what was not checked.

Its craft is `skill/model/mechanics.md` (three checks and which one a change needs),
`skill/model/detail.md` (what makes a model read as real) and `skill/model/finish.md` (mechanisms
you can see). It came from AirformDataRoom's mechanism sweeps and Vision's CAD detailing.

## The three layers

```
skill/                 the core: what an agent reads; installed as .claude/skills/jstack
  SKILL.md             the mode: pick a playbook, the non-negotiables, gates, parallel work
  worker.md            what every spawned agent reads first
  harness.md           the tools and models jstack runs on, by name
  writing.md           house style for replies, docs, commits
  principles/          one file per principle
  playbooks/           one file per playbook
  skills/              one file (or folder) per skill
  agents/              reviewer roles a subagent is started with
  design/              the design skill: taste, craft, motion, critique
  model/               geometry craft
projects/<app>.md      the adapter, one per repository, installed as project.md
projects/<app>/        that repository's own playbooks and design chapters, installed as project/
dials.toml             the numbers the playbooks run on
jstack.toml            the manifest: version, playbooks, what each project gave
install.mjs            writes the skill into a repository
scripts/check.mjs      checks the source: every named file exists, nothing names a product repository
test/                  the installer's tests (node --test test/)
LESSONS.md             the evidence each rule came from
UPSTREAM.md            the pinned commit of each adapted source, and how to take a later change
LICENSE-*, NOTICE-*    the adapted sources' licences, installed with the skill
guide/                 the guide, for people; not installed
audits/                dated findings about one repository
automations/           pstack's dormant benny pack, kept for reference; not installed
```

Three layers, kept apart:

1. **The core** (`skill/`) is the same in every repository. It never names a product repository's
   files, commands or people. Where it needs one, it says "the gate `project.md` names for this".
2. **The adapter** (`projects/<name>.md`, and `projects/<name>/` when a repository has playbooks
   or chapters of its own) is the one part that differs: that repository's rules, layers, gates,
   tokens, model checks and records. It outranks the core.
3. **The dials** (`dials.toml`) are the numbers: how many look-and-fix rounds, what score ends a
   design pass, how finely a mechanism is swept. The core's text names a dial by its key in double
   braces, and the installer writes the value in, so an installed copy reads as plain numbers. A
   dial changes how much checking a pass does; it never switches a rule off.

### Change it

Never edit an installed copy. `VERSION` makes a local edit visible (`--check` reports it as
`differs`), and the next install removes it.

- **A rule for one repository** goes in its adapter, `projects/<name>.md`, or a playbook or
  chapter under `projects/<name>/`.
- **A rule for every repository** goes in `skill/`, with a line in `LESSONS.md` saying what it
  came from and a line in `CHANGELOG.md`. Raise `version` in `jstack.toml`. Test a change to how
  agents behave with the **Eval** playbook before you trust it. Run `node scripts/check.mjs` (every
  file a skill names exists, every file is reachable from `SKILL.md`, nothing names a product
  repository, no long dashes or unknown dials) and `node --test test/` before you install.
- **How much checking a pass does** is a dial. Edit the `value` line in `dials.toml` (inside its
  `min` and `max`), or press minus and plus in Control.
- **The owner's review** is the best source of a rule. His words go into the project's design
  document, dated and quoted, and their general form comes here.

Then install again into each repository, and commit there.

### Write a repository's adapter

Copy `projects/_template.md` to `projects/<name>.md`. Every section is short and literal; the
core reads it by these headings:

| Section | What goes in it |
|---|---|
| Read first | The rules file and the area documents, in order. They outrank the skill. |
| Layers | Where a shape lives, where it is measured or served, where it is drawn. One owner per piece of state. |
| Rules that bind | The invariants a change must hold: security and safety boundaries, person-only actions, what never enters the repository, what waits for the person. |
| Gates | The commands, narrowest first, and what each proves. Which one is the release path. |
| Design | The design document, where the tokens are and which token plays each role (ground, carrier, face, hairline, ink, type, space, corners, data, states, motion), the specimen page, the capture command, the widths and themes to capture, the rules a test enforces. |
| Model | Where numbers live and how they are graded, the checks for geometry and motion, how a model is released. Left out when the project has no geometry. |
| Instruments | What the **Improve** playbook can run to measure the product. Left out until there are some. |
| Records | The log, tracker, board, evidence folder and scoreboard. |
| Commits | The message style, what each commit must pass, and whether committing waits for the person. |
| The jstack source | Where the source checkout is and the install command. |

Say how to drive the app (the browser pane, a native-window driver, a CLI), because the core says
"the way `project.md` says to drive the app" wherever pstack named a tool. A playbook that only
one repository runs (Foundation's plan board, hosting a company app in a machine, leading a swarm
of agents) goes in `projects/<name>/` and is listed in the adapter. Keep the adapter readable: a
row that needs more than a few lines links to a section of the project's own documents.

## See it in Control (not built yet)

The plan is for Control → Agents → jstack to draw this repository: the playbooks, the dials with a
minus and plus each, what each project gave, and for every registered project whether its
installed copy is current, behind, edited or hand-written. Control has no reader for it yet. The
contract it would follow (how `VERSION`'s two digests are computed, what `jstack.toml` and
`dials.toml` hold) is in `audits/consolidation-2026-12-10.md`, and `install.mjs` exports
`digest()` with a test that pins its output.

## Not shipped here

A few things jstack refers to but does not bundle:

- Claude Code's built-in `simplify` skill stands in for pstack's `/deslop`: the pass over the diff
  before each commit. The built-in `code-review` skill is an extra seat on a review, not a
  replacement for **interrogate**.
- Driving the app (pstack's `control-ui` and `control-cli`) is each repository's own: the browser
  pane, a native-window driver, a CLI. `project.md` says which.
- A repository's verify skill is made in that repository by **create-verification-skill** and
  committed there.
- Cursor's Bugbot, Automations, Projects and cloud agents have no Claude Code equivalent. A step
  that needs one says what jstack does instead, or says plainly that the step is skipped and why.

## Why no planning skill?

pstack's answer holds: the best spec is code. Prototypes settle open questions, a README or a
tutorial sets the target for shared code, and a written plan comes last, from the **Multi-phase
plan** playbook, once the design has settled. Where a repository keeps a plan (a board, a
backlog), `project.md` says where, and the plan is written there, not in a new document.

## Make it yours

`/jstack` is one person's style. **automate-me** reads your own sessions and drafts a mode of
yours that routes through jstack underneath. **reflect** turns one session's lesson into a
proposed change; **correct** turns a repeated mistake into a check in the repository. A rule that
holds for one repository goes in its adapter; one that holds for all goes in `skill/`, tested
with the **Eval** playbook. Models are yours too: run **setup** again, or change one role's line.

## Credits and licences

- **pstack**, Lauren Tan, MIT, commit 8b41f68 of
  [cursor/plugins](https://github.com/cursor/plugins/tree/main/pstack): the shape of the skill,
  the mode, the playbooks, the skills, the principles, the worker file, the reviewer role, the
  introduction and the guide this one is written from (`LICENSE-pstack`). Its dormant benny
  automation pack is copied unchanged under `automations/benny/` and is not installed.
- **impeccable**, Paul Bakaus, Apache-2.0, commit bc91dce of
  [pbakaus/impeccable](https://github.com/pbakaus/impeccable): the interface craft, the critique
  rubric and the design reviewer roles, rewritten from web-site design to application UI
  (`LICENSE-impeccable`, `NOTICE-impeccable.md`). Its CLI, browser tooling, hooks and font index
  are not taken.
- **Emil Kowalski's skills**, MIT, commit 8191efe of
  [emilkowalski/skills](https://github.com/emilkowalski/skills): the motion and design engineering
  in `skill/design/motion/` and `skill/design/engineering/` (`LICENSE-emil`). The Expo, Swift
  and mobile-native skills and the two "ask" skills are not taken.
- **tasteskill**, leonxlnx: the method of the design playbook (decide in writing, measure, judge
  from a picture). No text or code of it is here.
- **AnyMachine**, apekshik, MIT: the method of the mechanism checks. No code of it is here.
- **anatomy**, wheresryan22: the drawing craft the figure rules follow. No code of it is here.
- The taste chapters are Josh Leong's own preferences, from his earlier work and his reviews.

Every adapted file ends with a `Source:` line naming the file it came from and its licence, and says
it was changed. [`UPSTREAM.md`](./UPSTREAM.md) pins each source's commit and says how to take a
later upstream change. This repository is private to Form Industries. No licence is granted on its own text.
