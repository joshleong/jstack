# Build the change and clean the diff

The build playbooks share one discipline: say what you observed, and let the playbook demand the
evidence. This chapter shows what to put in the prompt for each common build task, then the
cleanup habits that keep diffs reviewable.

## Prompt each build playbook with what you know

A bug prompt states the symptom and asks for a reproduction first:

```text
/jstack undo after a section split restores the cards but not their wires. repro first, then fix
and verify.
```

A feature prompt states the behaviour and what must not change:

```text
/jstack let a person pin the first column of a table card. the board schema gets one field, the
stored boards from before still open unchanged. specimen first, then the board.
```

A refactoring prompt pins behaviour before structure moves:

```text
/jstack move wire routing into one module, zero behaviour change. capture a board with 40 wires
at three zooms first and prove the pictures are identical after.
```

A cleanup prompt states the fence:

```text
/jstack clean up the inspector panel's components. fence it to that folder. pin the behaviour
first; anything you find that is a bug goes on the board, not in this change.
```

A perf prompt states the measurement, not an impression:

```text
/jstack opening a 2,000-card board takes 3.1 s on this machine. trace it, fix the measured cause,
show me before and after over five runs each.
```

Each routes to its playbook (**Bug fix** `../skill/playbooks/bug-fix.md`, **Feature**
`../skill/playbooks/feature.md`, **Refactoring** `../skill/playbooks/refactoring.md`, **Cleanup**
`../skill/playbooks/cleanup.md`, **Perf issue** `../skill/playbooks/perf-issue.md`), and the
playbook supplies the steps you did not type: reproduce before fixing, name the data shape before
implementing, pin behaviour before restructuring, profile before optimising.

**Cleanup** and **Refactoring** differ in reach. Cleanup is jstack's own, one area a run (one
package, one module and its routes, one panel; never the whole repository in one pass):

1. Say the fence.
2. Build a script that lists the candidates (unused exports, local copies of a shared type, raw
   values the tokens should hold, one-caller wrappers, files over about 600 lines), so a reviewer
   can rerun the inventory.
3. Rank it: dead code first, then duplicates, then reshapes. Drop rows whose payoff is taste only.
4. Pin the behaviour of each slice. Deleting code nothing references needs only the search that
   shows zero callers, strings and dynamic imports included.
5. Name the structure the code is missing.
6. Subtract in a fixed order, one commit per kind: dead code; local copies of shared types;
   one-caller wrappers; repeated decisions collapsed to one source; guards for states that cannot
   happen inside the boundary; loose types; stubs that pretend to be final; comments that say what
   the code says.
7. Reshape only what the inventory earned, prove nothing changed, and revert any step that does
   not lower what a reader must hold in mind.

Refactoring is pstack's: a behaviour-preserving change to structure across modules, with every
caller moved and the old API deleted in the same wave. Security and safety boundaries are outside
every fence unless you name them: a permission or privacy check is never "a state that cannot
happen". Files another session has modified are outside every fence too.

A feature with a surface in it runs **Design** for the part that is drawn. The specimen comes
first: the new component alone on the project's design page, narrowest width first, before any
screen uses it. Vision's busiest clean day (116 commits) ran in that order: decision record, then
the component on the design page, then the feature, then the evidence.

For sustained improvement of one number there is **Hillclimb**
(`../skill/playbooks/hillclimb.md`). Give it the metric, a target and a floor on attempts, and it
loops one hypothesis at a time with a frozen measurement harness. It keeps wins and reverts
everything else. For "make it better" with no target, **Improve** (`../skill/playbooks/improve.md`)
measures first, picks the weakest thing a person meets, and hands it to one of the other
playbooks.

Both perf playbooks run **benchmark-checklist** on their numbers: Perf issue vets its baseline and
every number after it; Hillclimb vets its harness before freezing it.
[Verify and ship](./06-verify-and-ship.md#vet-a-measured-number-with-benchmark-checklist) shows
when to name it yourself.

Sometimes you want the cause before any fix. For a live symptom (a leak, an idle CPU spin, a
flicker in the CAD viewport) the **Runtime forensics** playbook instruments the running process.
For a profile you already captured, **Trace forensics** reads it and maps the hot frame to source.
Both return a diagnosis, not a fix:

```text
/jstack here's a performance trace from panning a big section. tell me where the frame time goes
and which source lines own it. no fix yet.
```

## Write the failing test first with **tdd**

When a bug has a cheap local test path, the whole prompt can be two words:

```text
/jstack tdd it
```

In context, that is enough. **tdd** (`../skill/skills/tdd.md`) writes the smallest test that fails
for the intended reason, then the fix, then reruns it. If a test would need broad harness setup
or brittle mocks, the skill says so and uses the closest real check instead. Do not force a test
where running the real server and reading the stored board is stronger evidence.

A test that pins a rule, a snapshot, a golden file or a ratchet's baseline is never edited or
regenerated to make a change pass (`SKILL.md`, "A pin is not an output"). If it changes, the
behaviour changed: the agent explains it or reverts.

## Load the TypeScript rules by name

**typescript-best-practices** (`../skill/skills/typescript-best-practices/README.md`) turns the type
principles into concrete rules: discriminated unions, `unknown` at boundaries, exhaustive
variants, types derived from the one schema. The mode reads it when a task touches `.ts` or `.tsx`
files; name it when you want it applied to a review.

## Clean before you commit

Before each commit, the **Opening a PR** playbook runs Claude Code's built-in `simplify` skill on
the diff (pstack's `/deslop`), and the mode applies **unslop** to the PR body and commit
messages. If you want it at any other moment, ask in plain words: remove narrating comments,
unsupported guards, dead compatibility paths and unrelated edits.

For prose, **unslop** (`../skill/skills/unslop.md`) takes a target and any extra rules:

```text
/jstack unslop the SPEC changes, british spelling.
```

`../skill/writing.md` is the house style it holds to: plain words, one idea a sentence, sentence
case headings, no em or en dashes, the measured number instead of an adverb, and no generic
conclusion. A commit subject says what changed for a person and carries the number when there is
one ("first paint 3.1 s to 0.9 s"), never "fix" or "wip" alone.

## Strip the comments with **no-comments**

Comments need their own pass, and not from the agent that wrote them: an author defends its
comments the way you would defend yours. Before review, hand them to fresh eyes:

```text
/jstack no-comments the diff.
```

**no-comments** (`../skill/skills/no-comments.md`) starts the Comment Sicko role
(`../skill/agents/comment-sicko.md`), a read-only reviewer with a short keep list: licence
headers, doc comments on a public API, links that explain what code cannot, behaviour forced by an
outside dependency you cannot reshape. Everything else goes. A surprise in your own code gets no
pass: the comment comes back as a refactor flag, and **no-comments** fixes the flags it accepts at
the root. When a comment claims a constraint ("do not remove"), the skill offers to encode the
claim as a type, test or lint. Either way, the comment comes out. A comment that says why the code
is this way, and could not be said by the code, stays.

The division of labour: `simplify` cleans the code, **unslop** cleans the prose, and
**no-comments** hands the comments to a reviewer who did not write them.

**Pitfall:** cleanup is not optional polish. A diff with narrating comments and defensive dead
weight reads as unfinished, and the extra code is where the next bug hides. If the diff feels
padded, say "simplify it" before you commit, not after review calls it out.

Next: [Verify and ship](./06-verify-and-ship.md).
