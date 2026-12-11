# Recipes and pitfalls

Prompts worth copying, then the mistakes everyone makes once, then the ones our own repositories
paid for. Swap in your own paths and finish conditions. The recipes are informal on purpose: that
is how they get typed, and the skills read intent fine.

## Understand an unfamiliar subsystem

```text
/jstack use how first to understand how a board loads on reconnect. then use why to find out why
it broke last week.
```

Mechanics first, history second. Each report says which sources it searched, so you know what the
answer stands on.

## Restate a noisy report before touching code

```text
/jstack read this thread. restate the underlying issue in your own words, in plain english.
don't change any code yet.
```

A misreading shows up in the restatement, where it costs one message to correct. Keep your theory
to yourself until the agent has stated its own. **in-your-own-words** asks for the restatement
alone.

## Sharpen a prompt before you send it

```text
/jstack sharpen: write the onboarding doc for the sync server.
```

You get what an expert would do that you did not ask for, the raw material they would start from,
their methods and tools, and an outside check that the result is right, and your prompt rewritten
to ask for it. It does not do the task. Send the rewrite when it reads right.

## Prototype before you pick

```text
/jstack prototype three layouts for the section inspector. put them behind a switcher on the
design page and send me pictures of each at 260 and 560 px, day and night.
```

You pick from things that run, not from descriptions. The agent answers its own layout and timing
questions on the way.

## Take one surface through the design loop

```text
/jstack the table card's header and rows weigh the same and the column menu spills at 260 px.
picture it day and night at every width, score it, write the decisions in the design document,
fix in order, picture it again, and show me before and after with the scores.
```

The whole loop is in [chapter 11](./11-interface-design.md). The scores before and after are the
argument; the pictures are the evidence.

## Model a part with a sweep

```text
/jstack model the cabinet door hinge in the CAD viewport. parts list, joints and load path first.
predict the least gap. sweep every control and both together, then the detail pass, then sweep
again.
```

The prediction is what makes the sweep a check rather than a look.

## Turn a settled design into a plan

```text
/jstack turn this design into a plan. small verifiable PRs, each with its own proof. put them on
the board as cards, not in a new document.
```

Ask only after the design settles. The plan is the deliverable, and it names the playbook that will
run each piece.

## Get a second opinion on a design

```text
/jstack arena: a second opinion on this thread and our approach.
```

Your current design becomes one candidate among several, and the synthesis says whether the panel
found something better or confirmed what you had. It costs little next to a design that is
expensive to reverse.

## Check independent slices in parallel

```text
/jstack swarm every e2e spec, one worker per spec, one report. one heavy run at a time on this
machine.
```

Each worker owns one spec. The lead waits for all of them and returns one `PASS`, `ISSUES` or
`BLOCKED` report instead of raw dumps.

## Review a branch skeptically

```text
/jstack interrogate the whole branch, skeptically. don't change anything yet. no nitpicks unless
it's a real bug or regression in behaviour.
```

The qualifiers do real work. "don't change anything yet" keeps it read-only, and the nitpick rule
filters the noise so the verified findings are worth your time.

## Fix a bug through a failing test

```text
/jstack repro the duplicate card on retry first. if there's a cheap test path, tdd it. then fix
and rerun.
```

"if there's a cheap test path" matters. A test forced through brittle mocks proves less than
running the real server and reading the stored board, and the playbook is allowed to say so.

## Repro and fix a report with proof

```text
/jstack repro this with verify-foundation. if it repros on main, fix it and show me a recording.
```

"if it repros on main" lets the run stop early when the bug is already gone. The recording lets
you check the fix before you read the diff.

## Prove a property tests rarely reach

```text
/jstack create-formal-verification-skill for reconnects. an edit made offline is never lost and
never applied twice.
```

You get one property checked in every case within a stated scope, a counterexample in your code's
terms if the code already breaks it, and a repository skill the next agent runs on any change to
that code.

## Vet a number before you post it

```text
/jstack benchmark-checklist this 40% first-paint win before it goes in the PR.
```

You get faster, slower, no measurable difference or inconclusive, with the run count, the range
and what limits the number.

## Stop correcting the same mistake

```text
/jstack correct agents keep adding card fields without adding them to the board schema.
```

The fix lands in the repository as architecture, a type, a lint or a test, so the next agent
cannot make the mistake.

## Make it better, one measured step

```text
/jstack improve. pick the weakest thing a person meets, score it before, fix it, score it after
on the same instrument, and write the scoreboard.
```

One run, one target, a score both times, and the next weakest thing named for the next run.

## Ask how without starting the work

```text
/jstack help how do i keep jstack on for a whole session?
```

You get an answer, a prompt to send, and where the answer came from. Nothing runs until you send
the prompt.

## Keep a run honest while you're away

```text
i'm going to bed, keep going until every e2e spec passes. do not stop. keep a decision log i can
audit in the morning. don't push.
```

The full contract is in [the overnight chapter](./07-overnight.md). The short form works once the
task and finish condition are already in the conversation.

## Redirect a drifting run

Steering prompts are one line:

```text
i said the goal is to repro. i did not ask for a fix yet.
```

```text
prove it works. show me the real board, not the build log.
```

```text
unslop that. no dashes.
```

You rarely need more words. You need the right name, and [the principles](./08-principles.md) are
the vocabulary.

## Get the reply in plain words

```text
/jstack bro
```

**bro** restates the last message like one person talking to another: no jargon, shorter. Use it
when a reply is thorough and you still do not know what it said.

## Catch up on a session you left running

```text
/jstack ketchup
```

**ketchup** says in plain words what changed since your last message, then lists each call
waiting on you with its pick, evidence and risk. It changes nothing while it reports.
**ketchup-video** shows the same as a short subtitled video of slides.

## The pitfalls

- **Listing skills in the prompt.** "use architect then arena then interrogate" reorders steps the
  playbook already sequences. State the goal and constraints. Name a skill only to override a
  default.
- **A vague finish condition.** "Make it better" gives `/loop` nothing to check. Give a command or
  an artifact that can pass or fail.
- **Leading with your theory of the cause.** The agent searches wherever you pointed. Ask it to
  restate the problem first, then share your hunch.
- **Taking the first design.** One attempt locks in the first shape the model thought of. Ask for
  prototypes or **architect**, and pick from evidence.
- **Polishing an abstract plan.** Adversarial review of a plan with no code behind it invents risks
  that will never happen. Settle the questions with prototypes, then review what got built.
- **Looping before you trust the loop.** A loop that cannot verify its own work only makes
  unchecked work faster. Get the verification path working first.
- **Trusting an unvetted number.** A warm cache, a dev build or a hidden pane can fake a speedup.
  Run **benchmark-checklist** before the number goes anywhere.
- **Correcting the same mistake by hand.** A correction in chat helps one run. **correct** fixes
  the repository so no later run repeats it.
- **Using arena for coverage.** **arena** repeats one brief, then picks a base and grafts.
  **swarm** partitions slices or declared race arms and aggregates one report.
- **Accepting every review comment.** Bots and people both file real catches and noise in one
  list. **interrogate** keeps only the findings a rerun proves and lists what it dropped, and you
  can override either way.
- **Faking a panel seat.** A ChatGPT or Gemini seat runs only when its CLI is signed in. A second
  Opus run labelled as another vendor is not a second opinion; the reply names the seat that could
  not run. When the Codex CLI is used as a seat, run it with its input closed, or it waits for
  input that never comes.
- **Reporting success off a green build.** A build proves it compiles. Ask for the real command,
  flow, stored value or picture, and expect the evidence in the reply.
- **Writing a skill freehand.** Route it through **Authoring a skill** so the checks and review
  happen.
- **Editing an installed copy.** The next install removes it, and `--check` reports it as
  `differs` until then. Change the source and install again.

## What our repositories paid for

These are from `LESSONS.md`: failures seen in our own history, each with the rule that now stands
against it.

- **Restyling with no written decision.** Creation's look changed about six times in seven weeks,
  and its design document still describes a look the code has left. Foundation's card chrome was
  reworked on 27 November, 5 December and 6 December; one layout moved twice in two days. The rule: write the
  decision in the design document before the restyle, and a surface restyled twice without one is
  not restyled a third time; stop and ask what it is for.
- **Parallel sessions in one checkout.** Foundation has 24 commit messages that appear twice, 86
  merges, and a commit taking back another session's uncommitted lines. Vision's sessions
  committed each other's files. AirformDataRoom made about 35 "Checkpoint" commits in one day. The
  rule: your own worktree, stage by path, shared files written once by the lead, no checkpoint
  commits.
- **Work nobody could see.** In Vision, requests the owner "couldn't see" were on a branch he was
  not running, with about 60 worktrees live. The rule: land where the person looks, and do not open
  a new track while one of yours waits unmerged.
- **Worktrees on the wrong base.** A worker's worktree starts from the remote's main. When local
  main is ahead, the worker builds without those commits and its branch conflicts on return. The
  rule: tell the worker the commit to start from, and rebase and test again when it comes back.
- **Checks that miss the release.** Vision v0.2.125 broke on a lazily imported worker; typecheck
  and tests do not bundle. Creation pushed with 48 of 89 browser tests failing. The rule: a change
  to bundling or start-up runs the real build, and the base checks are green before the first edit
  and before each commit.
- **Polish with no stop.** Vision's lighting ran 37 times in 8 days. The rule: **Improve** ends a
  loop after a few runs that move their target less than a point, and the next step is a question.
- **Two drawings of one thing.** Vision's hand-drawn motor figures did not match the CAD and were
  removed. The rule: one source for each thing, every other view derived from it and held by a
  test.
- **A limit raised in place of a fix.** Creation's first-download budget was broken four times,
  then raised. The rule: a ratchet may fall and never rise, and a pin is not an output.
- **Redesign by generation.** AirformDataRoom's carrier dock went through 12 generations, with
  clashes found late by sweeps run after the fact. The rule: sweep every control before calling a
  generation done; generations are a cost, not progress.
- **Evidence from the wrong surface.** Vision spent about 30 commits catching up on native-window
  checks after the evidence came from the browser edition. The rule: prove it on the surface a
  person uses, and say which surface each result came from.
- **Documents that outgrow reading.** Foundation's design document reached 249 KB in 307 lines,
  and a review column held 116 cards. The rule: a row is a few lines, superseded text is removed,
  and **Minimize Reader Load** applies to documents too.
- **A first pass shipped as the last.** Vision's owner's note on first model passes was "still too
  simple". The rule: the second pass is in the plan from the start.

That is the guide's main path. If you skipped ahead, go back to [setup](./01-setup.md) and run one
real task; the habits stick from use, not from reading. For a surface, read
[chapter 11](./11-interface-design.md) next.

Back to the [guide index](./README.md).
