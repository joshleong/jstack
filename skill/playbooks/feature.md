# Feature

You own the design. Plan it, have it built, review it, prove it.

1. **Trace the subsystem.** Read the code the feature passes through, end to end: where its shape
   lives, where it is measured or served, where it is drawn, and the area's document
   (`project.md`, "Layers" and "Read first"). Read the plan card or backlog item if the feature is
   one, including how it says it will be proven.
2. **Check the rules it touches.** List the rules and invariants the feature crosses
   (`project.md`, "Rules that bind"). Each one becomes a constraint in the design, not a later fix.
3. **Sketch two shapes, pick one.** Types, signatures and module boundaries, before any logic. Pick
   the one where each piece of state has one owner, each task has one way to do it, and callers
   need to know least. Prefer extending an existing shape to adding a parallel one. Where the spec
   is ambiguous, take the choice that keeps the person's data safest and costly actions most
   explicit, and write it where the project keeps decisions.
4. **Say how it will be proven, before building.** The check, the command, the picture or the
   measurement that will show it works, on the surface a person uses. If nothing can see the
   feature yet, the first unit is the instrument: a sample scene, a specimen page, a fixture.
5. **Subtract first.** Remove what the feature makes dead or redundant before adding to it.
6. **Plan the throughput,** as four task-list items. Write `n/a: <reason>` rather than dropping one.
   - Blocking first steps: the shape and anything every slice needs.
   - Independent slices: disjoint files that can be built in parallel.
   - Shared state: files or keys two slices would write, generated files included. Split them, or
     serialize.
   - Smallest safe split: if one builder is best, say why.
7. **Drawn parts on the specimen first.** A new primitive, panel or card is built and shown where
   the project shows its components alone (`project.md`, "Design"), at every width and theme, and
   only then used in a screen. Run the `design` playbook for it. A part with geometry runs `model`.
8. **Build in verifiable units.** Each unit ends in a gate before the next starts. Delegate code to
   a subagent with a full brief when the work is more than a handful of edits; keep the design and
   the review in the lead.
9. **Prove it on the matching surface.** The check from step 4, run and read. Real input wherever
   one exists: the person's own file, the pinned engine, the machine's own numbers. A wrong surface
   or an "inconclusive" result is not a pass: say so.
10. **Document it.** The commands, routes and scenes in the project's documents, its log or
    tracker, and its evidence, in the same change.
11. **Stress a contested design.** If two shapes were close, try to break the chosen one with a run
    (a failing test, a repro) before calling it done. Only findings proven by a run count.
12. **Order the commits** small and green, and stop. Pushing or a PR waits for the person.

**Reply:** what was built, what was chosen and why, the throughput plan, the gates and their
output, which surface it was proven on, open decisions.
