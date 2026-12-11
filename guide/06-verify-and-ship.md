# Verify the result and open a PR

"It compiles" is not evidence. **Prove It Works** (`../skill/principles/prove-it-works.md`) makes
the agent check the real artifact before it reports success, and your job is to make "the real
artifact" checkable. This chapter covers stating a finish condition, choosing the surface the
proof comes from, vetting a measured number, making a verification skill for the app, formally
verifying a property tests rarely reach, opening the PR, and driving it to merge-ready.

Verification is the slowest step in most agent work, because it is the step that usually waits on
a person. Make the agent able to do it, and you stop being the bottleneck. Skip it, and running
more agents only gets you more unchecked work to review.

## State the finish condition up front

Put what done means in the first prompt, in whatever words fit:

```text
/jstack add CSV export to the table card. the stored board does not change, the CSV opens in a
spreadsheet with the same row and column counts, and a 60k-row table exports in under 2 s. show
me the evidence.
```

Now the agent has three checks it can run, not a mood to satisfy. The reply should carry the exact
commands and what they printed. If a check could not run, a good reply says "inconclusive" or
"not checked". A confident reply without evidence is a warning sign.

Match the check to the change:

- A server change runs the route or the socket and reads what was stored.
- A CLI change runs the real command.
- A surface change walks the changed flow in the running app: drag the card, wire the ports,
  resize the panel, at every width and theme `project.md` names. When it must match a reference
  pixel for pixel, the **Visual parity** playbook (`../skill/playbooks/visual-parity.md`) diffs
  pictures against a frozen baseline instead of judging by eye.
- A geometry change runs the **Model** playbook's checks: the catalogue, the control sweep, the
  measurements against the prediction.
- A parser or a migration replays a saved input, and reads back the written value.
- A perf change compares before and after profiles.
- A change to how the thing is bundled, packaged or started runs the real build. Typechecks and
  unit tests do not bundle.

Ask for the proof as an artifact you can inspect yourself: the failing test and then the passing
one, a before-and-after recording, the trace, the pictures in the project's evidence folder. If
the fix already merged, ask for the same check again on main. An artifact beats a plausible
explanation, because you can challenge it without replaying the run.

## Prove it on the surface a person uses

A result says which surface it came from: local or live, browser or native window, one person or
two, the dev server or the production build. Vision spent about 30 commits catching up on checks
in the native window after the evidence had come from the browser edition, and a release broke on
a lazily imported worker that neither the typecheck nor the tests bundled. Creation pushed with 48
of 89 browser tests failing. So:

- Evidence comes from the surface `project.md` names for the change. "Not checked in the native
  window" is a valid line in a reply. A silent skip is not.
- A change that touches packaging runs the release path, not only the dev server.
- A clean run measured only the state it was shown. Press each tab and fold, change the state,
  and check the picture or the number changed with it.

For a small diff you do not fully trust, **blast-radius** (`../skill/skills/blast-radius.md`) finds
what it could break elsewhere, names the one fact that makes it safe, and proves that fact by
running code, not by arguing.

## Vet a measured number with **benchmark-checklist**

A before-and-after number is the easiest evidence to get wrong by accident. A warm cache, a dev
build on one side, a frame budget measured in a hidden pane, or work that never ran inside the
timed region can each produce a convincing speedup. Before you report or act on a number:

```text
/jstack benchmark-checklist the table sort speedup before it goes in the PR.
```

**benchmark-checklist** (`../skill/skills/benchmark-checklist.md`) asks seven questions and wants
evidence from a run for each:

1. What limits the number, and why is it not double?
2. Did every side run tuned the way production runs (the production build, the real GPU)?
3. Does the result break a physical limit, like disk bandwidth, core count or the display's
   refresh rate?
4. Did anything error or return wrong output?
5. Does it reproduce over alternating runs, with a median and a range?
6. Does it matter end to end, on the path a person waits on?
7. Did the work actually happen inside the timed region?

The verdict is faster, slower, no measurable difference, or inconclusive, with the run count, the
range and the limiter. It says inconclusive when it cannot name the limiter or a side ran untuned.
The mode already runs it inside **Perf issue** and **Hillclimb**; name it yourself when you
measured something outside them, or when someone else's number looks too good. It is the working
form of **Explain the Number**.

## Create a project verification skill

The surface bullet above hides a real requirement: the agent needs a scripted way to drive your
app. If `project.md` names one (an end-to-end suite, the browser pane, a native-window driver over
the webview's debugging port, a CLI), good. If not:

```text
/jstack create-verification-skill
```

**create-verification-skill** (`../skill/skills/create-verification-skill/README.md`) interviews the
repository, not you. It works out what a person touches, how the app starts locally, what can
drive it (an existing harness first, otherwise a browser over its debugging protocol, a terminal,
or plain HTTP), what evidence proves behaviour, and whether two instances can run side by side
(two people on one board need two). It asks you only what the code cannot answer.

It writes `.claude/skills/verify-<app>/` in the repository: instructions with Launch, Doctor,
Drive, Evidence and Cleanup sections, a Helpers section for any script it ships, and a feature map
under `features/` indexing what the app does and what result proves each feature works. Before
handing it over, it proves the skill once end to end: launch, doctor, drive one feature, capture
evidence, clean up, then confirm the evidence survived the cleanup. If that proof fails, do not
use the output.

From then on "verify it in the app" is a step any agent can run in this repository with no setup
conversation. Name it when you want the proof in a specific form:

```text
/jstack build bulk archive for sections. use verify-foundation to prove it and show me a
recording and pictures.
```

```text
/jstack repro this with verify-foundation. if it repros on main, fix it and show me a recording.
```

Once it works, a **swarm** can split a full pass by feature-map entry and aggregate the results,
confirm a perf win over a big enough sample, or fuzz the app for regressions before a PR.

Treat the verification skill as infrastructure. Commit it, so every person and every agent drives
the app the same way. Then **Build the Lever**: when agents keep writing throwaway scripts to
click through the app, ask for a small control CLI the skill calls instead. A CLI agents use well
has:

- a few composable commands, each doing real work;
- a `--dry-run` on anything destructive;
- subcommands that reveal features gradually;
- error messages that say what to do instead;
- full `--help` text;
- machine-readable output, such as JSON.

Make the dev setup repeatable too: seeded boards, test people, and one command that brings the
environment up the same way every time, on its own ports and data so it does not collide with a
session you have open.

## Keep the verification skill honest

Apps change, and feature maps go stale. Run this regularly; Claude Code's `/loop` or a scheduled
task can run it so nobody has to remember:

```text
/jstack maintain-verification-skill
```

**maintain-verification-skill** (`../skill/skills/maintain-verification-skill.md`) audits the
generated skill: one read-only source reader per feature in parallel, then one live pass that
drives every mapped feature. It ends in exactly one of three outcomes. `clean` means full coverage
and nothing to change. `changed` means one PR of proven corrections, confined to the verification
skill's own folder. `blocked` names the blocker. It never edits product code. If the live pass
catches a product regression, it reports the regression instead of hiding it with a doc edit.

## Prove a property with a formal verification skill

A verification skill proves the paths you drive. Some bugs live on paths nobody drives: two moves
of one card that arrive out of order, a reconnect in the middle of a write, a lease that expires
mid-job. Tests rarely reach those. For code where such a bug is costly:

```text
/jstack create-formal-verification-skill for the sync server's move merge. two people moving one
card must converge to the same position on every seat.
```

**create-formal-verification-skill** (`../skill/skills/create-formal-verification-skill.md`) picks
the target from the code if you name none: a promise the code makes, where a break harms people
and tests rarely reach the case. It picks the strongest target, not the easiest.

The question picks the tool. Whether events can happen in a bad order suits a model checker over
a small model of the design; TLA+ is the default in any language. Whether the code behaves for
every input suits a verifier that runs on the code. If none runs on your language, the agent says
so and tests the real code with generated inputs, not a hand-written model of the function. A
property that must hold at every size can need a proof. The agent says which tool it chose and
why.

It verifies one property and shows that property failing on a broken variant of the code, because
a check you have never seen fail proves nothing. When the current code already breaks the
property, you get the counterexample as a short sequence of steps in your code's terms. The
property stays as stated, so the finding stays a finding. Product code does not change unless you
ask.

It writes a repository-local skill that tells the next agent whether a change touches the
verified code, how to run the check in one command, and how to tell a real bug from a modelling
error. Before handing over, it follows that skill once on a scratch change that breaks the
property, and the check must catch it. The handoff says what was verified, with which tool and
bounds, what the check found, and what it does not cover. A pass covers the model or the bound,
not the whole system.

The skill records which code each check covers and the commit where it last matched. Merges and
refactors that skip the skill can leave the check passing on a description of code that is gone.
After them, run **maintain-formal-verification-skill**: it updates the verification from the code,
reruns it, shows each updated check can still fail, and says whether each failure is drift or a
bug.

## Show the behaviour as a statechart

A counterexample in model terms convinces you. The person who owns the behaviour needs to see it
in their terms:

```text
/jstack statechart what a person sees when they edit a card offline and come back.
```

**statechart** (`../skill/skills/statechart/README.md`) draws a Mermaid chart of what the person sees,
generated from a TLA+ model, so the picture and the checked model cannot drift. The reader's rules
("you never see Saved while you are offline") become invariants. The chart marks each state that
breaks a rule, and the report gives the shortest path to it in the reader's words. Before the
hand-off the agent reproduces each bug path in the real code, so a modelling error does not reach
the reader as a bug. It also compiles a Lean 4 proof into a lemma dependency chart and proof tree,
flagging unproven gaps, failing steps, native code and custom axioms.

## Record it

Before a reply says done, the records `project.md` names say what is now true, in the same change:
the pictures in a dated evidence folder (before and after, by slice), the status in the spec, the
card on the board, the log entry, the scores on the scoreboard. Foundation keeps over 200 evidence
folders; they are why a later session can trust a claim without replaying it.

## Open the PR

```text
/jstack open the pr. small ordered commits, evidence in the description.
```

The **Opening a PR** playbook (`../skill/playbooks/opening-a-pr.md`) works from a worktree,
arranges the work into small landable commits (subtraction first, then the reshape or the
feature, then follow-on cleanup, each passing its gates on its own), runs `simplify` on the diff,
writes a one-minute briefing as the body, and opens the PR with `gh`. Pushing the branch and
opening the PR are on the list of things that wait for your word; a prompt that says "open the pr"
is that word for this PR, and nothing more. Stacked follow-ups beat a growing branch.

In a public repository, a PR body or commit message never describes a security gap that is not yet
fixed.

## Drive the PR to merge-ready with Babysit

An open PR starts collecting blockers at once: checks fail, reviewers comment, main moves. Hand
that to the **Babysit** playbook (`../skill/playbooks/babysit.md`):

```text
/jstack babysit this pr. get it green.
```

Babysit watches the PR with `gh` and takes blockers in order: conflicts, then review threads, then
CI. It never rebases or force-pushes on its own: a conflict or a stale base comes back to you with
the branch that needs the rebase. The comment triage is skeptical, because people and bots file
real catches and noise in the same list. A real finding gets a fix; noise gets the disproof posted
on the thread. When all you want is status, ask smaller and it answers without starting the loop:

```text
/jstack check on pr 412. anything outstanding?
```

Babysit stops at merge-ready. It never merges, even with everything green, because merging is a
different decision and yours.

## Land the stack with Shipping

Green is not the same as safe. When you are ready to land, say so:

```text
/jstack land the stack.
```

The **Shipping** playbook (`../skill/playbooks/shipping.md`) verifies each PR independently before
it lands anything. One fresh worker per PR proves the behaviour live, and the agent that judges a
change is never the one that wrote it. Then it lands only the contiguous verified run from the
bottom, one PR at a time, and reports the first PR that breaks the chain. A verified PR above an
unverified one waits, because merging it would pull the gap in underneath. "Land the stack" is
your word for these merges; where a merge to main is a release, `project.md` may still want you
to press it yourself, and the reply says what the packaged app was not checked on.

Next: [Run work while you sleep](./07-overnight.md).
