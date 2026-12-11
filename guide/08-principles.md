# Steer with principle names

jstack keeps its principles one to a file in [`../skill/principles/`](../skill/principles/). The
mode reads their index at the start of every multi-step task, reads the full file of each one the
task triggers, and names each applied principle in its reply along with the decision it changed.

You do not invoke principles. You use their names to steer. Each name points at a complete rule
the agent has already read, so one phrase redirects the work more precisely than a paragraph.

## Steering in practice

The agent is about to bolt a fourth adapter onto three existing ones:

```text
subtract before you add. delete the obsolete adapters first, then design what's left.
```

It claims success because the build passed:

```text
prove it works. open a real board, move the section, reload, and show me the wires on their
ports.
```

Two workers are about to write the same generated types file:

```text
separate before serializing shared state. each worker leaves generated files alone; you write
them once at the end.
```

It is about to restyle the inspector for the third time this week:

```text
write the decision before the restyle. what is this panel for, and where is that written?
```

It typed a clearance into the model:

```text
grade every number. where does that 2 mm come from? derive it.
```

Each phrase lands because the rule behind it is specific. The agent still has to say, in its
reply, which decision the rule changed. A citation with no decision behind it means the agent
named the rule without applying it.

## The principles, briefly

The core principles decide how much to build and when to rethink:

- [Laziness Protocol](../skill/principles/laziness-protocol.md) prefers deletion and the smallest
  change that solves the problem.
- [Foundational Thinking](../skill/principles/foundational-thinking.md) chooses the core data
  structures, and what concurrent actors share, before writing logic.
- [Redesign from First Principles](../skill/principles/redesign-from-first-principles.md) designs
  a new requirement in as if it had been there from the start.
- [Attack the Premise](../skill/principles/attack-the-premise.md) writes down the premise two or
  more failed fixes shared and tests it directly before the next fix.
- [Subtract Before You Add](../skill/principles/subtract-before-you-add.md) removes dead weight
  before building on top of it.
- [Minimize Reader Load](../skill/principles/minimize-reader-load.md) collapses layers and hidden
  state a reader must hold, in code and in documents. Foundation's design document reached 249 KB
  in 307 lines before this was applied to it.
- [Outcome-Oriented Execution](../skill/principles/outcome-oriented-execution.md) converges a
  rewrite on the target design instead of keeping throwaway compatibility states alive.
- [Experience First](../skill/principles/experience-first.md) chooses the person's result over
  implementation convenience.
- [Exhaust the Design Space](../skill/principles/exhaust-the-design-space.md) builds two or three
  competing prototypes when there is no precedent.
- [Build the Lever](../skill/principles/build-the-lever.md) builds the script that does or proves
  the work, so a reviewer can rerun it. When an agent keeps doing the same thing by hand, have it
  write the tool or skill it wishes it had. If a script can do a step the same way every time, use
  the script, and save agents for the judgment calls.

The architecture principles decide where state, validation and compatibility live:

- [Model the Domain](../skill/principles/model-the-domain.md) encodes repeated rules in one
  structure, not scattered conditionals.
- [Boundary Discipline](../skill/principles/boundary-discipline.md) validates at the boundary (a
  route, a socket, a file read, a tool's output) and trusts internal types. Permission checks are
  boundaries.
- [Type System Discipline](../skill/principles/type-system-discipline.md) makes illegal states
  unrepresentable, and makes a value not known absent rather than a default that looks real.
- [Make Operations Idempotent](../skill/principles/make-operations-idempotent.md) converges
  retries on the same end state. A write that carries a request id is this principle in a schema.
- [Migrate Callers Then Delete Legacy APIs](../skill/principles/migrate-callers-then-delete-legacy-apis.md)
  migrates and deletes in one wave. Stored data is the exception: a persisted format changes by an
  additive, versioned migration.
- [Separate Before Serializing Shared State](../skill/principles/separate-before-serializing-shared-state.md)
  removes the sharing before adding coordination.

The verification principles define what counts as proof:

- [Prove It Works](../skill/principles/prove-it-works.md) verifies the real artifact, on the
  surface a person uses, not a proxy.
- [Fix Root Causes](../skill/principles/fix-root-causes.md) reproduces and traces to the cause
  before changing code.
- [Sequence Work into Verifiable Units](../skill/principles/sequence-verifiable-units.md) ends each small
  unit in a check before starting the next.
- [Test Behaviour, Not Implementation](../skill/principles/test-behavior-not-implementation.md)
  asserts what the code's users can observe.
- [Explain the Number](../skill/principles/explain-the-number.md) names what limits a measured
  number and rules out that it measured something else. **benchmark-checklist** turns it into
  seven questions answered from real runs.

The delegation principles keep parallel work sane:

- [Guard the Context Window](../skill/principles/guard-the-context-window.md) routes bulk reading
  to workers and keeps findings in the lead.
- [Never Block on the Human](../skill/principles/never-block-on-the-human.md) proceeds on
  reversible work and presents the result. Pushing, merging, releasing, deleting data, messaging
  and anything paid still wait.

The meta principle turns lessons into checks:

- [Encode Lessons in Structure](../skill/principles/encode-lessons-in-structure.md) turns advice
  repeated twice into a lint, check or script. **correct** applies it to a whole repository
  ([Make it yours](./09-make-it-yours.md#fix-the-environment-with-correct)).

Our own ten were learned in our repositories, and `LESSONS.md` in the jstack source has the
evidence for each:

- [One Source, Many Outputs](../skill/principles/one-source-many-outputs.md) makes one description
  produce every view of a thing and holds them together with a test. Vision's hand-drawn motor
  figures did not match the CAD and were removed; its section drawings and solids now come from
  one reference model.
- [Work the Claim a Second Way](../skill/principles/work-the-claim-a-second-way.md) checks against
  an outside oracle, a hand calculation, a conserved quantity or both ends of a range. Creation
  checks its geodesy, solar and building data against PROJ, pvlib and IfcOpenShell, and building
  every setting at both ends found a duct through a column.
- [Grade Every Number](../skill/principles/grade-every-number.md) labels a number measured,
  published, derived, estimate or placeholder, and computes a derived one from its sources.
- [Score Before and After](../skill/principles/score-before-and-after.md) scores a quality first
  and uses the same instrument afterwards. Vision's Altium import went from 4 of 5 practitioner
  checks failing to 5 passing, and from over 3 minutes to 6 seconds, on the same files.
- [Ratchet, Do Not Remind](../skill/principles/ratchet-do-not-remind.md) gives a count that should
  fall a baseline it may not rise above. Foundation's colour allow-list went from 19 to 12 in one
  commit and may only shrink; Creation's style counts reached zero. Creation's download budget,
  broken four times and then raised, is what happens without one.
- [Write the Standard Before the Sweep](../skill/principles/write-the-standard-before-the-sweep.md)
  writes the rule and its check before a change across the whole application.
- [Plan the Second Pass](../skill/principles/plan-the-second-pass.md) puts the detail pass in the
  plan, because the first pass at anything that must read as real is reliably plainer than the
  reference. Vision's owner's note on first passes was "still too simple".
- [Stop at Diminishing Returns](../skill/principles/stop-at-diminishing-returns.md) stops when
  passes stop moving a score, and turns the next step into a question.
- [Land Where the Person Looks](../skill/principles/land-where-the-person-looks.md) counts work as
  finished only when it is visible on the branch and surface the person runs. Vision's owner could
  not see requests that sat on a branch he was not running, with about 60 worktrees live.
- [No Is an Answer](../skill/principles/no-is-an-answer.md) gives a real judgment when asked whether
  to do something or shown an approach. If an addition does not earn its place, the agent says so;
  agreement is not the default.

Do not memorise the list. Skim it now, then come back when you catch the agent doing something a
name here would have prevented. That is how the vocabulary sticks.

Next: [Make it yours](./09-make-it-yours.md).
