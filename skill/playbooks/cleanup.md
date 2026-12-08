# Cleanup

You own the contract. The structure changes; the behaviour does not. A bug or a missing feature
found on the way is written down and split out; the cleanup lands first, against the pinned
behaviour.

1. **Fence the scope.** What the person named, otherwise the files the current diff touches. Say
   the fence before starting. Nothing outside it changes, however tempting. Security and safety
   boundaries (`project.md`, "Rules that bind") are outside every fence unless the person named
   them; a guard on one of those paths is never "a state that cannot happen".
2. **Pin the behaviour.** Find the tests that cover it. Where there are none, write a
   characterization test (or capture the picture, or save the command's output) before moving any
   code. Type checks are not a pin. A snapshot is never rewritten to make the cleanup pass.
3. **Name what the code is missing.** The structure that would remove branches or invalid states:
   a type, a table, a state machine, one owner for a piece of state. Plain local code that already
   reads clearly stays.
4. **Subtract.** In this order, each its own small step with the pin green:
   - dead code, unused items, stale references and orphaned docs;
   - one-caller wrappers and pass-through layers;
   - repeated decisions and copied helpers, collapsed to one source of truth;
   - validators and guards for states that cannot happen inside the boundary;
   - comments that say what the code already says. A comment that says why stays.
5. **Reshape, if still worth it.** Move toward the named structure in small behaviour-preserving
   steps. An API that changes has every caller moved and the old one deleted in the same step.
   Check every rename against the files, strings and docs, not just the compiler.
6. **Prove nothing changed.** The pin passes. For a larger move, compare before and after on the
   real artifact: the same command output, the same picture at every width, the same JSON, the
   same bytes.
7. **Keep only what lowers reader load.** Count what a reader must hold in mind before and after
   (layers, hidden state, mutable scope, lines). A step that does not lower it is reverted, even
   if it compiles and passes.
8. **Order the commits:** subtraction, then reshape, then follow-on cleanup, each green alone.

**Reply:** the fence, what was removed and reshaped, the pin and the equivalence proof, the
reader-load change with its counts, what was reverted, and the bugs or features split out. No new
behaviour.
