# Run work while you sleep

This is the payoff for everything before it. An agent you can trust to verify its own work is an
agent you can leave alone with a hard task. What makes that safe is not hope. It is a finish
condition that can pass or fail, a worktree of its own, a list of what still waits for you, and a
decision log you audit in the morning.

## Earn the trust before the loop

A loop you do not trust only produces unchecked work faster, and the mess compounds with every
iteration. Before you leave one running, check it has earned it:

- You have done the task once by hand, or watched an agent do it, so you know what good looks
  like.
- The agent has the tools and signals you would use: the verification skill, the profiler, the
  logs, the capture command for the surface.
- Every stage proves its work and can stop the line when the work misses the bar.
- You have read a few transcripts and turned the repeated failures into tools, skills or checks.

Make the loop autonomous only after all four hold. Until then, run it while you watch.

## The overnight contract

A good handoff has the goal, the finish condition, the permissions, and an escape hatch. It does
not need to be long:

```text
/jstack i'm going to bed. move every caller of the old sync client onto the new one in a fresh
worktree off main. done means zero old callers, the two-person e2e spec green, the old client
deleted. keep a decision log. commit locally as you go; don't push.
/loop until done. if you're truly stuck after a few hours, stop and write up why.
```

What each line buys you:

- "I'm going to bed" is a session override: the agent stops asking about reversible things and
  keeps going.
- "done means ..." turns the goal into checks every iteration can run.
- "fresh worktree off main" keeps the run from colliding with anything else you have open, and
  with any other session in the same repository.
- "commit locally as you go" pre-answers the permission the agent would otherwise stop on.
  "don't push" restates what waits anyway: pushing, merging, releasing, deleting data, messaging
  anyone and anything paid wait for your word whatever the night's mood.
- `/loop` is Claude Code's built-in way to wake a prompt again, on an interval or at the model's
  own pace. The **Autonomous run** playbook (`../skill/playbooks/autonomous-run.md`) uses it to
  re-check the finish condition each wake.
- The escape hatch lets it stop at a genuine dead end and write up why, which beats eight hours of
  creative goal reinterpretation.

Because you will review this work after stepping away, `/jstack` routes it through
**figure-it-out** (`../skill/skills/figure-it-out.md`), which designs the run's phases before any
code and wires in the decision log.

The run lives on your computer. A session only works while the machine is awake and Claude Code
is running. Workers run in local worktrees; a remote agent that carries on with the laptop closed
runs only where your plan offers one and you ask for it, and it cannot reach the app on your
machine. Plan the night with that in mind.

To stop a run on purpose, tell the agent to pause, or that you are about to go offline or restart.
The **Pause safely** playbook (`../skill/playbooks/pause-safely.md`) finishes or backs out of the
current step, commits a checked unit (never a "WIP" or "checkpoint" commit: AirformDataRoom made
about 35 of those in one day, and nobody could tell which were safe), and writes a resume note. A
fresh session picks the work up from that note through **Session pickup**. Saying "keep going"
never triggers a pause.

## What the loop does all night

```text
  +-> check the finish condition (done? stop and report)
  |     |
  |     v
  |   make the smallest justified change
  |     |
  |     v
  |   verify against the real artifact
  |     |
  |     +-- progress? yes -> commit (a checked unit)
  |     +-- progress? no  -> discard the change
  |     |
  |     v
  |   log one decision row
  +-----+
```

One change, one check, one log row, every iteration. Changes that did not help are discarded, not
left to ride. A plateau means pivot, not stop, and the finish condition never quietly relaxes to
declare victory.

A loop on a quality rather than a predicate needs its own stop. Vision's lighting was reworked 37
times in 8 days. The **Improve** playbook's loop ends when the last few runs (a dial,
`improve_stall`) each moved their target less than a point and found no failing check, and the
same subject may take only a few runs in a row (`same_subject_runs`). Then it says so: the next
step is a question for you, not another polish pass (**Stop at Diminishing Returns**).

## The morning audit

**show-me-your-work** (`../skill/skills/show-me-your-work/README.md`) is what makes the run reviewable.
Each row records the time, the phase, the decision, the reason, a pointer to the evidence and the
result, in a TSV (`decisions.tsv`, or `.audit/<task-slug>.tsv` when several runs share a folder).
It stays local by default. Commit it when the work is ambitious enough that a reviewer needs the
trail to trust the result.

When you are back:

```text
/jstack show-me-your-work catch me up on what you did last night.
```

Before it hands back the summary, it starts a reviewer on a different model to read the trail and
the transcript (a ChatGPT or Gemini seat where one is signed in; otherwise a fresh Opus worker,
and it says so), and the reply ends with an Attention section listing what deserves your scrutiny.
Read that section first, then the rows it points at. You are auditing decisions, not re-reading
the night.

For a quick status instead of an audit, run **ketchup** (`../skill/skills/ketchup.md`) in the
session that ran the work. It reads only, and tells you in plain words what changed since your
last message, with the pictures and small diagrams the work produced. Then it lists each call
waiting on you (a push, a merge, a choice between options) with its pick, the evidence and the
risk, so you can decide from the reply alone. **ketchup-video** does the same as a short subtitled
video of slides.

## When the night holds a queue, not a task

The contract above drives one task to one finish condition. Some nights hold more: a queue of
independent changes, or a whole programme. Two playbooks and one skill scale the same trust up.

**Autopilot-full** (`../skill/playbooks/autopilot-full.md`) runs a queue of independent PRs to
merged. Each PR gets one owner agent that carries it from build to merge-ready, and no owner
merges on its own verdict. A swarm of fresh verifiers checks the owner's code-ready head. A later
rebase or small fix gets one fresh verifier; only new behaviour or a large new diff calls the full
swarm again. Only a clean verdict on the patch that would merge authorises the merge, and the
merge itself is one of the things that wait for your word: say so in the prompt, for this queue,
or it stops at merge-ready.

```text
/jstack full autopilot on these four board cards. each is independent. you may merge each one
whose verdict is clean; don't push anything to main that is a release.
```

**Autopilot-stack** (`../skill/playbooks/autopilot-stack.md`) is Autopilot-full without the merge.
You wake to verified PRs, each with its verdict, and you review and land them yourself. A PR
stacks only on a PR it builds on. Pick it when you want your own eyes on the work before anything
merges, which in a repository where main is a release is most nights:

```text
/jstack autopilot these five changes, but don't merge. i'll land them in the morning.
```

A whole programme, such as moving every card type onto new chrome, has no playbook of its own.
`/jstack` routes large or cross-cutting work to **figure-it-out**, which designs one rigorous run:

```text
/jstack move every card type onto the new carrier and face chrome. own it until each one is
converted, pictured day and night at every width, and waiting for review. i'll check in twice a
day.
```

## Lead many agents

Cursor gives pstack a "Project": a coordinator thread whose subagents run in the cloud. Claude
Code has no such thing, so in jstack the lead is your session, and its workers are `Agent` calls
from it. The habits carry over:

- The lead does not write code. It designs, briefs, reviews every diff, and writes the summary.
  Each worker's prompt starts with `Read <absolute path>/worker.md before anything else.`, so it
  holds the kickoff's bar, decides reversible calls instead of asking you, and reports what it ran.
- One body of work per session: a feature, a migration, a perf push, a cleanup. Several can run
  side by side in their own worktrees.
- Disjoint files run in parallel; slices that write the same file run one after another. Shared
  and generated files are written once, at the end, by the lead.
- Each worker's branch comes back to the lead, who rebases it onto the current main and runs the
  gates before accepting it. A worktree starts from the remote's main, not your local one.
- Give each PR a verification swarm before it merges, and let Autopilot-stack carry the queue.
- Ask the lead for a plan backed by data, and have it answer open questions with prototypes
  before it asks you.
- The lead says how many agents it started. They cost tokens; spawn one only for real fan-out or
  a large read.

A repository can have its own playbook for leading a swarm, for putting work on its board for
other agents, or for filming the work; it lives in `projects/<name>/` and its adapter lists it.

One prompt can carry a whole body of work from research to execution:

```text
/jstack make this repository easier for agents to work in. use correct and architect on the last
three months of commits and review comments to find the mistakes agents make most here. use
recall for context from my sessions. answer open questions with prototypes instead of asking me.
come back with a plan backed by real data. once i approve it, run it with autopilot-stack.
```

## Let loops start themselves

Every loop above waits for you to start it. A scheduled or event-driven run removes that step.
Software maintenance splits into stages that suit this: triage a report, reproduce it, fix it,
verify the fix. Two rules keep such a line trustworthy:

- Every stage can stop the line. Triage can decide the report is expected behaviour, repro can
  fail to reproduce it, and the fixer can judge the change too risky. Each of those outcomes is
  useful, because it keeps bad work from reaching the next stage, where it costs more to undo.
- Every stage hands over evidence. Repro attaches pictures and a recording of the broken state,
  and the fix attaches before and after. A person can check the agent fixed the right thing
  before reading a line of code.

pstack ships such a line as an automation pack on Cursor Automations, which Claude Code does not
have. In Claude Code the nearest pieces are `/loop` in a session you leave open and the `schedule`
skill or scheduled tasks. Each is standing configuration that starts agents on your account, so
jstack sets one up only on your word; a scheduled task in the cloud cannot reach the app on your machine, so a stage
that must drive the app runs locally. Nothing in such a line pushes, merges or messages anyone
without a person.

**Pitfall:** a duration is not a finish condition. "Work on this for four hours" gives the agent
nothing to check, and you wake up to four hours of motion instead of a result. Give `/loop` a
predicate that can pass or fail.

Next: [Steer with principle names](./08-principles.md).
