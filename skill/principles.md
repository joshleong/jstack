# Principles

Each is cited by name from the playbooks. Name the one that changed a decision in the reply.

## Shape

- **Model the domain.** Stateful or branchy code gets a structure: a state machine, a typed model,
  a table or registry, the right collection. Not conditionals spread across files.
- **Foundational thinking.** Decide the core types and what concurrent actors share before writing
  logic.
- **Redesign from first principles.** A new requirement is designed in as if it had been there from
  the start, not bolted on.
- **Type discipline.** Illegal states are unrepresentable. External data is parsed at the boundary
  (a route, a file read, a tool's output, a provider's response) and trusted inside it. A value not
  known is absent, never a default that looks real.
- **Boundary discipline.** Guards and error handling live at system edges; the logic between them
  stays pure, in a module with tests. Privacy and permission checks are edges too.
- **One source, many outputs.** One description of a thing produces every view of it (the drawing
  and the solid, the readout and the caption, the type and the validator), and a test holds them
  together.

## Size

- **Laziness protocol.** The smallest change that solves the problem. One decision in one place.
- **Subtract before you add.** Remove dead weight, then build. Design for observed use, not
  speculative cases. A reference with nothing new in it is deleted, not stubbed.
- **Minimize reader load.** Count layers and hidden state. Collapse one-caller wrappers. Shrink
  mutable scope. This holds for documents too: a row or an entry that has grown past a paragraph is
  split or cut.
- **Migrate callers, then delete the legacy API,** in one change. No compatibility shims.

## Proof

- **Prove it works.** Check the real thing: run it, read the value, look at the picture. When a
  check fails, suspect the way you looked before the system.
- **Fix root causes.** Trace back to the first wrong state and fix it there.
- **Attack the premise.** Two failed fixes that share an assumption mean the assumption is wrong.
  Test it directly before a third fix.
- **Sequence verifiable units.** Small units, each ending in a check, ordered so the sequence
  proves itself.
- **Test behaviour, not implementation.** Assert what a caller can observe, so the test survives a
  refactor and fails when behaviour breaks.
- **Work the claim a second way.** A test that repeats the code's own arithmetic proves nothing.
  Check against an outside oracle, a hand calculation, a conserved quantity or both ends of a range.
- **Explain the number.** Before trusting a measured number, find what limits it and rule out that
  it measured something else. A clean result measured the state it was shown: change the state and
  check the result changed.
- **Grade every number.** Measured, published, derived, estimate and placeholder are different
  things. A number says which it is, and a derived number is computed from its sources, not typed.
- **Score before and after, on the same instrument.** A quality that is being improved gets a
  score or a check first. The same captures, checks and files are used afterwards.
- **Build the lever.** Repeated mechanical work gets a script or a test, which a reviewer can rerun.

## Working

- **Guard the context window.** Wide reads and bulk output go to a subagent; the lead keeps the
  conclusion.
- **Never block on the person for something reversible.** Choose, do it, report the choice.
- **Ratchet, do not remind.** A rule that matters has a check that fails without it, and a count
  that should fall has a baseline it may not rise above. An instruction written twice becomes a
  test, a type or a ratchet.
- **Encode lessons in structure.** A defect an instrument could have caught gets a check in that
  instrument, in the same change. A rule learned goes into the project's document or this skill's
  source, not into a memory note alone.
- **Write the standard before the sweep.** A change across a whole application starts with the
  written rule and its check, then lands as one pass whose proof is before and after.
- **Plan the second pass.** The first pass at anything that must look or read as real is reliably
  plainer than the reference: the right parts, too few, too regular. The second pass is part of
  the plan, not a repair.
- **Stop at diminishing returns.** When passes stop moving a score, stop and say so. The next step
  is then a question for the person, not another polish pass.
- **Land where the person looks.** Finished means visible on the branch and the surface the person
  runs.
- **No is an answer.** If an addition does not earn its place, say so.
