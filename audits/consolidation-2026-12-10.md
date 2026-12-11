# Consolidation report: every jstack copy against 1.0

Working report for the lead; delete it when applied. Written 2026-12-10 by the consolidation
builder. 1.0 here means the committed `skill/` and `projects/` at `6393641` (read with `git archive
HEAD`, so other builders' edits in progress did not move the baseline).

## How the copies were compared

Each copy was split into paragraphs and list items, whitespace-normalised, and compared with 1.0's
file of the same name; every paragraph not in 1.0 was read and sorted. The Foundation worktrees and
the second copy of each repository were also compared with that repository's newest copy.

| Copy | Files | State against 1.0 and its siblings |
|---|---|---|
| `Foundation/.claude/skills/jstack` | 21 | The newest. 1.0's chapters plus additions (below). Its own: `playbooks/board.md`, `host.md`, `swarm.md`, `design/project.md`. |
| `Foundation/.agents/skills/jstack` | 16 | An older state of the `.claude` copy. Nothing it holds is missing from `.claude`. |
| `Foundation-wayback` (both) | 17, 16 | Older states (2026-12-09). Every paragraph not on main is an earlier wording of one main has. Nothing unique. |
| `Foundation-notes`, `_wt/foundation-carrier` (both) | 15 each | Older states (2026-12-06). Same: nothing unique. No uncommitted edits in any of them. |
| `Control` (`.claude` = `.agents`) | 6 | Predates 1.0 (no design). Nothing general beyond 1.0; repository facts went to the adapter. |
| `Vision/.claude` | 7 | Its design playbook is 1.0's design playbook's source; its passes add to the critique (b). |
| `Vision/.agents` | 6 | Older: no design playbook, reads `AGENTS.md`. Nothing unique. |
| `Vision-fix` (both) | 7, 6 | Byte-identical to `Vision`'s after carriage returns are removed. |
| `Vision/.claude/skills/vision-improve` | 1 | Already 1.0's `improve` playbook (a); its instrument table went to the adapter. |
| `Creation` (`.claude` = `.agents`) | 15 | 1.0's design chapters are its descendants. Its own: `design/project.md` (into the adapter); cleanup details (b). |
| `HomeForm` (`.claude` = `.agents`) | 4 own + pstack vendored | Its own `SKILL.md`, `worker.md`, `playbooks/cleanup.md`, `playbooks/design.md`. pstack is vendored whole and unedited. |
| `MetalForm/.agents` | 13 | Short MetalForm rewrites of 1.0's chapters. Its own: palette, ADR-031 cards, floor, panels (into `projects/metalform/design.md`). |
| `AirformDataRoom` | none | No copy. Adapter refreshed from `origin/main`'s `AGENTS.md` (local `main` is behind it). |

## What each repository had of its own, and where it went

| Repository | Its own | Went to |
|---|---|---|
| Foundation | board, host and swarm playbooks; `design/project.md`; tables and sections chapters; longer cards, panels, critique, guides, play; start steps (shared checkout, ports, plan card) | `projects/foundation/playbooks/board.md`, `host.md`, `swarm-stage.md`; `projects/foundation/design.md`; adapter; the taste under (b) |
| Control | Rules (`None`, person-only routes never MCP tools, probes only read, no `cargo fmt`), snap gates | adapter (refreshed from `AGENTS.md`: runs and worktrees, `gh`, merges, to-dos, `--measure`, release) |
| Vision | design passes with its tools (`panel-check`, Strata, selection-accents), heavy lock, instruments | adapter (instrument table, heavy lock details, panel rule, kanban); passes under (b) |
| Creation | `design/project.md` (tokens, flow files, warm-theme rule, inspector, Design Lab), layers, boundaries | adapter; cleanup details under (b) |
| HomeForm | Claude Code name map and models; autonomy overrides; worker rules; cleanup inventory lever; design language table, passes, CSS traps, design seats | `projects/homeform.md`; `projects/homeform/design.md`; harness, worker, cleanup, critique and seat rules under (b) |
| MetalForm | Graphite and Obsidian palette, ADR-031 cards, floor, panels, passes, tells | `projects/metalform.md`; `projects/metalform/design.md`; general parts under (b) |
| AirformDataRoom | (no copy) Inputs, Partners, Travel, World View rules on `origin/main` | adapter |

## (a) Already in 1.0

Not repeated in (b): name the data shape first; subtract before you add; prove it on the real
artifact; migrate callers then delete; the pin is not an output (Vision's "snapshot or golden file
is a pin"); unmeasured is absent (Control's "Unmeasured is `None`", restated in its adapter); parse
at the boundary; fix the root cause; ask only for what cannot be undone; the feature playbook's
trace, rules, two shapes, throughput plan, verifiable units, stress, ordered commits; cleanup's
fence, pin, name the structure, subtract order, reshape, prove, reader load; the design playbook's
fence, inventory, one question, picture before, critique passes 1 to 14, seven scores, the
first-minute cap (now a dial), decisions before styles, subtract, tokens, specimen first, measure,
look again, use it, record it, the tells, taking something from outside; the improve playbook
(`vision-improve`); all of `principles.md` and `writing.md` in every copy (the copies hold shorter
or earlier forms); Foundation's `taste.md`, `floor.md` and `flow.md` (identical to 1.0); Creation's
`cards.md`, `panels.md`, `play.md`, `floor.md`, `flow.md`, `critique.md`, `taste.md` (1.0's are
these or their later forms).

## (b) General: belongs in the core

Each item: the core file it belongs in, where it is now, and the exact text. "Foundation" means
`C:\Dev\Foundation\.claude\skills\jstack`. Where a core file is being rewritten by another builder,
the item is for the lead to merge into that builder's result. Names of a repository's files inside
an item are its examples; generalise them on the way in (rule 1).

### `SKILL.md` (or `principles/`)

1. **Use it before you say it is done.** From Foundation `SKILL.md`, Non-negotiables:
   > **Use it before you say it is done.** Do the job a person brings to the surface, from start to finish, with the pointer and the keyboard, and leave it the way a person would. What gets in the way is the work ("please test for this in the future"). A feature a person expects from the kind of thing it is (a spreadsheet's sort, a way back from a preview) is built, or named as missing.
2. **Look close before the owner does.** Foundation `SKILL.md`:
   > **Look close before the owner does.** A correction of his that a 2× close-up would have caught is a look that was skipped. After a correction, find every other place the same fault shows, fix them together, and add the check that holds it.
3. **The person's word covers one request.** Foundation `SKILL.md`, second half of "Ask only for what cannot be undone":
   > When he has said it ("push", "merge into main"), do it without asking again, and say in one line what was not checked (the packaged app). His word covers the work of that request, not the next one.
4. **A person's press stays a person's** (as a non-negotiable, not only through `project.md`). Foundation `SKILL.md`:
   > **A person's press stays a person's.** Starting a machine, a council session, a paid call or anything that leaves Foundation is never done by an agent, a token or a timer, in the product or in a builder's hands. Checks use the scripted runtime and stand-ins and spend nothing.
5. **Parallel work: moved ports.** Foundation `SKILL.md` Start step 6 adds to 1.0's "Work in your own worktree": "leave another session's unsaved edits alone, and run browser checks on moved ports". General form: a check that starts servers runs on ports of its own, named in `project.md`.
6. **Subagents: a worktree starts from the remote's main.** Foundation `SKILL.md`, Subagents:
   > A worktree starts from `origin/main`: tell the builder to fast-forward to local `main` first.
   (In Claude Code the `Agent` tool's `isolation: "worktree"` cuts from the remote branch; `harness.md` is the place.) Foundation's swarm adds: "first step `git merge --ff-only main`, report HEAD".

### `harness.md` (another builder writes it; from HomeForm `SKILL.md`)

7. HomeForm's name map, the best of the copies (its rows, exactly):
   > | todolist tool / `TodoWrite` | `mcp__ccd_turn__update_plan` |
   > | `/deslop` (cursor-team-kit) | the `simplify` skill over the diff |
   > | `control-ui` (browser, Electron, web) | `.claude/launch.json` + `mcp__Claude_Browser__preview_start` for the Vite board; `tools/drive*.mjs` (Playwright over WebView2 CDP) for the native window. Evidence goes to `docs/evidence/<yyyy-mm-dd>_<slice>/` |
   > | `control-cli` | `Bash` / `PowerShell` |
   > | `poteto-agent` | `subagent_type: "jstack-agent"` |
   > | `comment-sicko` | `subagent_type: "general-purpose"` with `<pstack>/agents/comment-sicko.md` as its first read |
   > | a Gemini or other non-Claude panel seat | omit `model`, run on the session model, say so |
   > | `interrogate` review | `<pstack>/skills/interrogate/SKILL.md`; the built-in `code-review` skill is an extra seat, not a replacement |
   > | Cursor `/loop`, Automations, Bugbot, cloud agents | skip with `Skipped in Claude Code: <step>. <reason>.` |
   The repository-specific cells (`tools/drive*.mjs`, `jstack-agent`) become "the way `project.md` says".
8. HomeForm `SKILL.md`, Models:
   > Code, prose, judgment: `model: "opus"`, `effort: "xhigh"`. Trivial mechanical edits and verification: `model: "opus"`, `effort: "high"`. Read-only searches: `subagent_type: "Explore"`, which may run on `sonnet`. Fable only when Josh names it, or after two Opus runs of the same brief failed its check. No role above xhigh. Subagents cost Josh tokens: spawn one only for real fan-out or a large read, and say how many you started.
9. HomeForm: "Skills inside `<pstack>/skills/` are not registered slash skills. Run one by reading its `SKILL.md`." General form for 2.0: a skill under `skills/` is read, not invoked as a slash command.
10. Design seats, general protocol (HomeForm `playbooks/design.md`, "Design seats"), for `harness.md` or the design playbook: "Seats are other models given one fenced slice each, in the same worktree, with disjoint files, and told another seat is working beside them." "Every brief carries: this playbook's path, the fence (files it may touch, files it may not), the findings to fix, the capture command, the gates, and 'report: findings fixed, scores before and after, files touched, anything left'. No commits by seats; the lead reviews the diff, re-captures, and commits." "A fix a seat needs outside its fence goes in a patch file in its evidence folder (`pending-*.patch`); the lead reviews and applies it. A seat never widens its own fence." "A seat's pictures can catch a sibling seat mid-save …: seats capture at the end, and the lead's native captures, taken after both reports, are the only 'after'." "Review a seat's work like a stranger's: read the diff, run the guards, look at the pictures. Keep what raised a score; revert the rest." The Codex line: `codex exec -m <model> -s workspace-write -C <worktree> - < brief.md` (close stdin).

### `worker.md` (another builder writes it; from HomeForm `worker.md`)

11. Generalised from HomeForm's worker rules, exact text with the repository names replaced:
   > These rules hold for every task even where your kickoff does not repeat them. Your kickoff overrides one only when it says so in so many words.
   > If you start an agent, the first line of its kickoff is `Read <path>/worker.md before anything else.`, with `<path>` the absolute path of the folder that holds this file.
   > The bar in your kickoff is the whole bar. Add no check, gate, sign-off or review round above it. With no bar stated, the change must be no worse than its base and pass [the base gates of `project.md`] and the tests of every package it touched.
   > Stay inside the files and area your kickoff names. Never stage, stash, revert or reformat a file you did not change. Commit by path, on the branch or worktree you were given, never on main.
   > Never push, open a PR, message anyone, [touch live systems `project.md` names], play sound, or call a paid API. Those are the lead's to ask the person about.
   > Never call a tool that shows a person a question. Make any choice you can undo, then report what you chose and why.
   > Hold or block only for a failing run at this head or a bug a user would hit. Report a problem the base already has in one line.
   > Report back: what changed (paths), the commands you ran with their pass/fail lines, what you did not verify. Put long logs in a file and give its path.

### `playbooks/feature.md`

12. Foundation `playbooks/feature.md` step 2, after the invariants:
   > When the feature is "make this as good as the real thing" (a table as a spreadsheet), list what the real thing does and build the list, not a sample of it. A known open-source library may supply the tedious part (formula.js for functions): read its licence, name it in the commit and beside the code.
13. Foundation step 3: "For anything drawn, do `playbooks/design.md` steps 1 to 5 here: the inventory, the one idea, the taste, what is there, and the component it extends." (MetalForm has the same.)
14. Foundation step 7, after "not a pass":
   > What the client computes and the server computes (a formula, a count) is checked to be the same value from both. Then use it as a person would, the whole job, and take 2× close-ups of every state it can be in.
15. Foundation step 10: "once given, merge by fast-forward, push, and say what was not checked." (pairs with item 3).
16. Vision step 8: "A stub says it is a stub on screen." Creation step 7: "A stand-in is labelled a stand-in."
17. Creation step 2: "A new model or tool also follows [the project's] integration contract and gets a license check and a `NOTICE` entry." General form: anything brought in from outside gets a licence check and a notice entry in the same change.

### `playbooks/cleanup.md` (HomeForm's lever and inventory, Creation's and Vision's details)

18. HomeForm `playbooks/cleanup.md` step 1: "**Scope one area.** One package, one app folder, one crate or the hub integration. Name it in the plan. Two areas are two runs." Vision: "never the whole repo in one pass."
19. HomeForm step 2, generalised:
   > **Build the lever first** (Build the lever). Write or reuse a script that produces the inventory, so a reviewer can rerun it: unused exports and files (an import graph from `git grep`, or the compiler's API), duplicate shapes (types and schemas defined outside the shared schema package), raw colours, stubs that do not say they are stubs, one-caller wrappers, files over ~600 lines, `any` without a comment, logic in the wrong layer. Put a lever worth keeping in the repository's tools with a line in its README; a one-off stays in the scratchpad.
20. HomeForm step 3:
   > **Rank the inventory.** Each row: what, where, why it costs reader load, the risk, the pin that will hold it. Order: dead code first (cheapest, safest), then duplicates, then reshapes. Drop rows whose payoff is taste only.
21. HomeForm step 4, last sentences:
   > Deleting code nothing references needs only the reference proof: the search that shows zero callers, including strings, `import()` calls, command names and callers in other languages.
22. HomeForm step 5: "One commit per kind of subtraction, gates green after each." Step 7: "Report the line delta (`git diff --shortstat main...`) and what got simpler for a reader."
23. Vision subtraction items: "app-local copies of a type or schema that [the shared package] owns"; "`any` without a reason, and React state on a hot path that [the motion library] should drive". Vision reshape: "logic out of a component or a [native] command into a tested module, a branch ladder into a table". Vision commits: "One changelog entry for the pass, with the line counts and the pin."
24. Creation cleanup: step 3 "a hook or module that a 2,000-line component is hiding"; step 4 "unused CSS"; step 5 "Check every rename against the files, strings, test ids, CSS classes, routes and docs … A persisted name (a vault record, a stored key, a column, a recipe field) is not renamed in a cleanup."; step 6 "and for a web change the same or smaller first download"; step 7 counts "props passed through". Foundation step 4: "leftover built files".

### `playbooks/design.md`

25. The level a change starts at. Vision copy step 1 and HomeForm step 1:
   > Say which level the change starts at: a rule, a token, a primitive, a pattern or a view. A lower level never overrides a higher one. Prefer the highest level that fixes it: three views with the same fault are one token or one primitive.
26. HomeForm step 1 (seat lessons): "Before fencing a view, follow its toolbar and row-action imports to the component and CSS that actually render them …; fence those files, not only the view."
27. Foundation step 3: "take a screenshot at 100 % and at the zoom people use it at, in each theme". 1.0 names widths and themes but not the zoom.
28. HomeForm step 7 and seats: "Before calling a changed picture a regression, check the sandbox: a stand-in that went idle … changes what a view shows without any code changing." And: "After a calming pass, check every view's primary action kept its weight: removing a showy effect … can leave the one main button as a bare link beside a pill."
29. HomeForm step 9, self-improvement: "**Then improve this playbook**: a finding that a pass caught late, or a seat got wrong, becomes a line here so the next pass catches it first." In 2.0 the line goes to the project's design chapter in the source, or to the core.
30. **Decision for the lead: the scores.** 1.0 and Vision have seven (answers its question, hierarchy, alignment, density, words, narrow widths, states). HomeForm has nine (answers its question, hierarchy, alignment, space, type, colour, interaction, consistency, states). HomeForm's chapter keeps its nine.
31. **Decision for the lead: the stop rule.** 1.0: nothing above minor and no score under the target, or after the rounds dial. Vision and HomeForm: "Stop when two passes in a row find nothing a person would notice." Foundation: "nothing above minor, or after three rounds".

### `design/critique.md` (passes)

32. Foundation passes 15 to 20 (verbatim in Foundation `design/critique.md`, lines from "15. **At rest, then in use.**" to "20. **Do the whole job on it.**"): at rest then in use (stacks that read as pagers, chrome taller or another colour than the reference card's, a container's head that appears only under the pointer, features in the face instead of the tray, tools of different kinds in one undivided bar, a box round tools); hold it (a guide shown where it cannot act); open every menu and list (a menu taller than a page, menus over the bar and the paper that repeat each other, two lists of the same things, a side list that shows only some, an action missing with no word on why, a card with no way to tell who put it there); leave every overlay (Esc, words on how to leave, the camera and selection put back); pick every kind of thing close up at 2× (`tables.md`); do the whole job on it.
33. Vision copy step 4 passes not in 1.0's critique, exact:
   > **Rows.** Controls in a row share one height. Captions are short and sit in one place relative to their control. Figures align on the decimal and carry their unit once.
   > **Space.** Related things close, unrelated far. No hole beside a short column, no box inside a box inside a box.
   > **Type.** Sizes from the [type] tokens, six at most on one surface. A clear step between a value and its caption. Words a person reads are 11 px and up; only a stage tag's values and a unit go smaller, never under 9 px. No orphan word on a heading's last line.
   > **Selection.** Chosen is a full [chosen] fill, never a side line.
   > **Words.** Plain and literal. A label names the thing, a button says what it does, an explanation is read once and then leaves.
   > **Narrow.** At [the narrowest width]: decoration has left, secondary groups have their own row, nothing spills, the stage is re-framed. It is a composition of its own, not the wide one squeezed.
   > **States.** Empty, loading, error, "needs the desktop app", a stub. Each says what it is and what to do next. A stub says it is a stub.
   > **Motion.** Springs from [the motion library], inside the motion budget, nothing moving on its own, reduced motion honoured.
34. HomeForm passes, exact:
   > **Space.** … Count the px between a control's glyph and the edge of its hover round, and between the rail's icons and the rail's edges. Cramped is a finding.
   > **Interaction.** Hover, press and focus on every control of the surface: the same lift, the same round, the same ring. A control styled differently from its siblings is a finding.
   > **Consistency.** The same thing drawn the same way across views (a section title, a pill, an icon button, an empty state). Grep for the class; if a view rolls its own, that is a finding.
   > **Words.** … A section title is a short noun phrase ("Lights, plugs and cameras"), because it is set in tracked capitals; a sentence goes in the lede under it.
   > **Colour.** … By day, a card's fill differs from the page by a visible step.
35. MetalForm passes, exact:
   > **Overflow & scroll.** Zero horizontal page overflow at `390px` and `1280px`; zero text-on-text collision; vertical page scroll never hijacked by horizontal/3D canvases.
   > **Honesty.** Every live number says its source (`model`, `operator`, `machine`, `sensor`, `demo`). No fabricated data pretending to be live telemetry.

### `design/taste.md` (tells)

36. HomeForm tells not in 1.0's table: "a section title that is a sentence; type under 10 px; a sub-card inside a card; glass on paper; a liquid or metaball effect on one button and not its siblings; a hover round tighter than its glyph; mixed paddings (10, 14, 18) next to each other".
37. **Disagreement:** HomeForm "loading (`.blocked` sheen, never spinners)" against 1.0 `cards.md` "Queued / running: a spinner or progress ring in the head". Kept HomeForm's in its own chapter; the core keeps its own until the lead decides.

### `design/cards.md`

38. Foundation `design/cards.md` is 1.0's file plus 20 paragraphs, none removed. It adds: the face's own stroke (the faintest line that reads, about 10 % of ink); a resize said by the carrier (the rim that would move takes a darker step under the pointer, nothing at rest); every container is a carrier and a face, one carrier forward at a time (the innermost under the pointer); presenting keeps the carrier in a fainter tone; **Chrome in use** (one pattern for every primitive: bar above for what you do to the card, tray below for what you do with what it holds; a primitive's features go in its tray; a container is the exception; every primitive's chrome is the reference card's size and parts, the owner's words of 2026-12-09 quoted); **Who put it here** (every card knows who put it there, recorded from the session, shown quietly in the menu; a note can be left on a single card and travels with it); **Stacks** (dropping a thing on its kind stacks it, one selection ring; a stack is a pile not pages, each under-card drawn as itself at its own small tilt, squaring up in use, the handle moves the pile and a drag on the top lifts one off; beside is not on; fit and crop are the frame's, never the file's). All general for any canvas of cards; the owner's quotes stay as quoted.

### `design/panels.md`

39. Foundation `design/panels.md` is 1.0's file plus 30 paragraphs, none removed. It adds four sections: **Lists in the side menu** (the whole list the person belongs to, pulled from the owning app, ordered kept-first then by kind under eyebrows; a press opens beside the work; never two lists of the same things: the app's own list folds while the side list is open, with a control to bring it back); **Menus** (a menu is about where it was opened: over a bar, that thing's features in words; over the paper, what can be put there; never repeat each other; one page of about seven rows with a dot index, turned by wheel, swipe, arrows or keys, never scrolling inside itself; contextual rows first; an action that cannot be done is shown with the reason in one muted line); **A pane about someone, and a guided setup** (a portrait is whole; facts are tags and a short list, not a fold named About; a conversation is typeset, ask, work and answer look different, reasoning is its own card; the box you write in is the pane's foot; many options are a grid of small tiles with one line of about five words; a setup is an index of steps, one on screen, Back and Next in one place; an error is a card with a title, a sentence, at most three steps and one action; a control over the work must take the press, checked at its own middle in every state); **Anything that takes over the screen** (says how to leave in words, the same pill everywhere; leaves on Esc, topmost only, a line being typed let go first; puts the camera, selection and keyboard back; opened by a deliberate act, never by selecting; held by one browser check that opens every overlay and leaves each by key and pointer). Plus two check lines ("Is the same list on screen twice? Fold one." "Open every menu: is any taller than one page?").
40. MetalForm `design/panels.md`, exact, not in 1.0:
   > **Situated inspectors & drawers.** An inspector … opens inline beneath or beside the work with a hairline rule, never floating unanchored over unrelated text.
   > **Tabular numbers & units.** Every metric, duration, gram count, dimension, and dollar amount uses [tabular numerals].
   > **Explanations read once.** [A first-run component and a way to see it again] instead of permanent paragraphs under headings.
   > **Mobile & narrow widths.** Every control row wraps cleanly or stacks at `390px` with `0px` horizontal page overflow and `≥ 44px` touch targets on coarse pointers.

### `design/guides.md`

41. Foundation adds rule 10 and a drop-guide check, exact:
   > 10. **Only where and when it can act.** The owner (2026-12-09, on docking a card to a section's side): "I'd prefer for it to be something that is really at the edges of a section when dragging items, and only reveals itself when you drag a primitive the edge of the section." A drop guide is not a map of every place a drop could go, shown on pickup. Picking a thing up shows nothing; a guide appears only when the held thing enters the thin band where that drop would happen, only for that place (one side, not both), and goes the moment it leaves. The place a drop lands anyway (back in the flow) needs no guide.
   and at the end of the check paragraph: "For a drop guide, pick the thing up and hold it in the middle of its surface: nothing should show. Then carry it into each edge band in turn: only that edge's guide shows."

### `design/play.md`

42. Foundation, exact, extending 1.0's stack line and adding one:
   > - A stack looks like a stack: edges of what is behind show at the bottom and right. A thing dropped on a thing of its kind joins it as a stack; dropped beside it, it stays its own (`cards.md`).
   > - Overlap is chosen, never an accident of layout. Things make room for each other unless the person set their container free-floating or unlocked the one thing; then it lies over the rest and they do not move for it (`sections.md`).
   (Note Foundation's own `cards.md` Stacks says the under-cards are drawn "as itself (not as blank edges)": the play line should say so too.)

### `design/tables.md` (new chapter)

43. Foundation `design/tables.md`, whole (5.2 KB). Two halves: **A table is a spreadsheet** (three things are picked, cell, row and column, and blocks of each; each has its own menu holding only its own thing; a filter hides, never deletes, and says how many; the header is told apart by weight, a 2 px rule and bold, not a box; a card dropped on a cell gives a live reference; functions from a known set with the names a person types, computed the same by the server; say what is not built) and **What is picked**, which holds for every selection in a product: a pick outlines only itself; one ring drawn once on the grid lines, not per cell (within half a pixel); the ring has the thing's shape (square on square cells); no second outline beside it; flush at the edge; the same ring everywhere, and "the one you are on" drawn as picked, not as a plate; find the rule that is drawing it before writing a third. Then **Looking at one**: 2× close-ups of every kind of pick at the first and last row and column, day and night, and a spec that asserts the rules. Foundation-only parts to generalise: `formula.js` (keep as the example), `--select`, `--glass-blur-thin`, "SPEC §7".

### `design/sections.md` (new chapter)

44. Foundation `design/sections.md`, whole (6 KB): containers that hold cards. **Its tools stay behind it until asked** (at rest a name and a menu; pressed, head and foot push out from behind inside its own bounds and the panel moves in, no neighbour moves; one container's tools out at a time; archive before delete; what pushes out is larger than what rests, 28 px presses and 14 px words); **Tools of different kinds are kept apart** (groups left to right: shape and layout, what you add, its own marks; shape tools straight on the carrier with no pill; what runs in the container goes at its foot; least-used fold first into "more", the name last); **Two menus, by where you press**; **Picking several** (Shift+click empty or full, one ring each, a bar for merge and split, an action needing a shape offered only when the pick makes it, otherwise a muted line says why); **How its cards lie** (organized or free-floating per container; one card unlocked to float; overlap is the sign, no badge); **Check**.
   **The lead must resolve one conflict before it goes in:** the chapter keeps an older section, "The head is always out (superseded the same day by the section above; kept for the reasoning)", whose rule ("A container whose name a person needs at rest shows its head at rest … nothing hides when the pointer leaves") contradicts the newer one ("At rest a container shows its name and a menu, nothing else"). Foundation's own `design/project.md` still says "a section's own head is its carrier, always out", which is the older rule; I carried that line into `projects/foundation/design.md` as written because `DESIGN.md` there is the authority. The core should carry one rule, and the superseded section should go (1.0's `writing.md`: "Superseded text is removed, not stacked").

### `design/floor.md` or `design/panels.md`

45. MetalForm, a general canvas rule, exact:
   > **Never take the scroll.** Every 3D canvas, SVG drawing, or panning thread lets plain vertical wheel scroll the page. Zoom requires `⌥/Ctrl/⌘ + wheel` or pinch and shows [a zoom hint].
   And "Reduced motion. … no idle animations, instant camera/tab transitions."

### A CSS traps list (a design chapter or `design/craft/`)

46. HomeForm's traps that hold in any web interface, exact:
   > A shadow token composed into rings (`0 0 0 1px …, var(--shadow)`): flat is `0 0 0 0 transparent`, never `none`, which voids the whole declaration.
   > Cards moved by JS springs writing inline `transform`: CSS hover and press use the independent `translate` / `scale` properties.
   > A component with `border: 0`: a hover `border-color` does nothing until a rest border is set.
   > A padded `height: 100%` child inside a fixed-height `overflow: hidden` card needs `box-sizing: border-box`, or its padding clips the card's bottom; `grid-row` does nothing inside a flex column.
   > A row of page tabs that can overflow fades under its neighbours, never cuts a word.
   Plus Foundation `tables.md` 7: "When a look does not change, a later rule is winning. Read the computed style on the real element before writing a third rule over the first two."

## (c) True of one repository: what went into its adapter

- **Foundation** (`projects/foundation.md`, `projects/foundation/…`): the full invariant list and
  its tests, the two build lines and `FLOWFORM`, the shared checkout and its ports, Josh's word and
  what it covers, `plan:push` and public issues, the release path, kept grids, the e2e and frames
  gates, `project/design.md` (tokens, files, rules, how a review becomes a rule, outside sources),
  and the board, host and swarm-stage playbooks. Two facts were added from the repository itself:
  `FOUNDATION_SIBLINGS` for a worktree's server, and the two things a person meets with a hosted
  app (`docs/hosted-apps.md`).
- **Control**: refreshed from `AGENTS.md`; the person-only routes are listed by kind; to-dos for the
  person's steps; `--measure`; `cargo xtask release`; the README's claim that Control draws jstack
  is marked as not yet true.
- **Vision**: CLAUDE.md §0 and §1 (with No Java), the panel width rule, the native-check rule, the
  instrument table from `vision-improve`, the heavy lock in full, the kanban, `Vision-fix` as a
  worktree.
- **Creation**: `AGENTS.md`'s rules in full (private projects, Vision's tables untouched, no
  implied scheduling or paid services, authorized work not held twice), `design/project.md`'s
  tokens, flow files, warm-theme rule, design gates, the inspector command and the Design Lab.
- **AirformDataRoom**: `origin/main`'s Inputs, Partners, Travel and World View rules; the
  `test:travel` script named in `AGENTS.md` does not exist on `origin/main`; local `main` is behind.
- **HomeForm**: everything above plus the install consequence (below).
- **MetalForm**: `AGENTS.md`'s session order, invariants, layers, board commands, database rule,
  desktop app build; its design chapter.

## Files written

| Path | Bytes |
|---|---|
| `install.mjs` | rewritten, about 9.3 KB |
| `test/install.test.mjs` | new, 13 tests, all pass (`node --test test/install.test.mjs`) |
| `projects/foundation.md` | rewritten |
| `projects/foundation/design.md` | new |
| `projects/foundation/playbooks/board.md`, `host.md`, `swarm-stage.md` | new |
| `projects/control.md`, `vision.md`, `creation.md`, `airform.md` | rewritten |
| `projects/homeform.md`, `projects/homeform/design.md` | new |
| `projects/metalform.md`, `projects/metalform/design.md` | new |
| `CONSOLIDATION.report.md` | this file |

The installer was run only into temporary folders.

## install.mjs: what changed

- `projects/<app>/…` is installed as `project/…`, with dials rendered. `project.md` is rendered too
  (no adapter holds a dial yet except `projects/homeform/design.md`, which uses
  `first_minute_cap`), so installed bytes are unchanged for 1.0's adapters.
- Every root file named `LICENSE-*` or `NOTICE-*` is installed (today `LICENSE-pstack`,
  `LICENSE-emil`, `LICENSE-impeccable`, `NOTICE-impeccable.md`). They are in the installed digest,
  not the source digest, as `LICENSE-pstack` was in 1.0.
- Folders named `node_modules` or `.git` are never walked, in the source or in an installed copy
  (the statechart scripts have a `package.json`; an `npm install` there would otherwise change both
  digests).
- `--list` prints each adapter, its title, and the files of its own folder.
- `--check` prints, for each target that differs, `first: <path> (<why>)`: not installed, not in the
  source, edited or behind, or `VERSION` with a different stamp.
- `digest()`, `dials()`, `render()` and the `VERSION` format are unchanged. The digest of
  `[["a.md","one"],["b.md","two\r\nlines\n"]]` is `c153c17eba15` from both 1.0's installer and
  this one; a test pins it. A project with no folder of its own gets exactly 1.0's file set and
  stamp (a test holds that too).
- The functions are exported (`build`, `run`, `compare`, `adapters`, `targets`, `installed`,
  `walk`) and take a `root`, so the tests build a source tree in a temporary folder.
- `.agents/skills/jstack` is written only where `.agents/skills` exists, as in 1.0. For MetalForm,
  whose copy is only in `.agents`, the installer also writes `.claude/skills/jstack`.

## What Control needs

**Control has no jstack reader.** There is no `control_core::jstack`, no `jstack.toml` or
`dials.toml` parser, and no `control jstack` command on `main`, in its three `.claude/worktrees`,
in `C:\Dev\Control-night`, or on any local or remote branch (searched with `git log --all` and
`git grep` across every ref). 1.0's `README.md` and the installer's comment describe it as if it
existed. So nothing in Control has to change for 2.0; the whole reader is still to be built, and
this is its contract:

1. **`digest(files)`**: SHA-256 over, for each `(path, text)` sorted by path: the path in UTF-8, a
   `\n`, the text with every `\r` removed in UTF-8, then `\n` and a zero byte. Lower-case hex, first
   12 characters. Paths are ASCII with forward slashes, so Rust's byte order of `String` equals the
   installer's string order (assert ASCII). Test vectors: `[("a.md","one"),("b.md","two\r\nlines\n")]`
   gives `c153c17eba15`; no files gives `e3b0c44298fc`. `sha2` is already a dependency of `controld`;
   `control-core` has only `serde`, so either add `sha2` there (pure, builds for wasm) or keep the
   hashing in `controld`.
2. **"source"** for project `P`, computed from the jstack checkout (`[jstack] path` in
   `control.toml`): `("dials.toml", text)`, `("projects/P.md", text)`, **every file under
   `projects/P/` as `projects/P/<rel>`** (new in 2.0; the only change to 1.0's contract), and every
   file under `skill/` as `skill/<rel>`. Skip any folder named `node_modules` or `.git` (also new).
   Not `README.md`, not `jstack.toml`, not the licence files.
3. **"installed"**: every file under `<repo>/.claude/skills/jstack` (and `.agents/skills/jstack`
   where it exists) except `VERSION`, as `<rel>`, with the same skip. The new `project/` folder and
   the licence files are picked up by the walk; nothing special is needed.
4. **`VERSION`**: four lines, `version = "<x.y.z>"`, `project = "<P>"`, `source = "<12 hex>"`,
   `installed = "<12 hex>"`. States: no folder, missing; a folder with no `VERSION`, hand-written
   (HomeForm, MetalForm and every copy today); recomputed installed digest not equal to `installed`,
   edited; `source` not equal to the source digest computed now, behind; otherwise current.
5. **`jstack.toml`**: `version` (string); `[[playbook]]` tables with `key`, `title`, `does`, `from`
   (array of project keys); `[[origin]]` tables with `project`, `name`, `kept`, `cost` (arrays of
   strings). 2.0 has many more playbooks (one file each, plus project playbooks such as
   `projects/foundation/playbooks/board.md`): Control should not assume five, and should draw
   whatever `[[playbook]]` lists. If the lead adds project playbooks to the manifest, a field such as
   `project = "foundation"` on a `[[playbook]]` would let Control draw them under their repository.
6. **`dials.toml`**: one table a dial with `value`, `min`, `max` (integers), `what`, `used`
   (strings). The − and + edit only the `value` line, as text. In 2.0 a dial can be used in a
   project chapter (`projects/homeform/design.md` uses `first_minute_cap`), so `used` may need to
   name more than playbook keys.

## For the lead to decide or do

1. **`jstack.toml` has no origins for HomeForm and MetalForm** (I may not write it). Proposed:
   ```toml
   [[origin]]
   project = "homeform"
   name = "HomeForm"
   kept = ["pstack vendored whole under its own rules", "A Claude Code name map for every pstack step", "The language in numbers, checked every pass", "Other models as fenced design seats", "The cleanup inventory as a rerunnable lever", "The playbook improved after every pass"]
   cost = ["A seat that stopped without a report", "A regression that was an idle stand-in"]

   [[origin]]
   project = "metalform"
   name = "MetalForm"
   kept = ["Cards only for objects you could pick up", "Every live number says its source and age", "Views never take the scroll", "A layout spec at three widths"]
   cost = []
   ```
   The `cost` lines for HomeForm come from its own playbook's notes (Neon stopped twice without the
   report line; idle stand-ins changed pictures); LESSONS.md has no entry for either yet.
2. **Installing into HomeForm removes its vendored pstack** and its own `SKILL.md`, `worker.md` and
   playbooks (the installer replaces the folder). HomeForm's `AGENTS.md` §6a,
   `.claude/agents/jstack-agent.md` (which reads `jstack\pstack\skills\poteto-mode\SKILL.md`),
   `.codex/agents/jstack-agent.toml` and `tools/sync-pstack.mjs` name those paths and must change in
   HomeForm in the same commit. The adapter says so.
3. **Foundation's section head rule** conflicts with itself (item 44). Ask the owner which holds.
4. **Scores and the stop rule** (items 30, 31), and **spinner or sheen** for loading (item 37).
5. **Rule 6 of the brief and other builders' files:** `skill/design/motion/animate.md` and
   `recipes.md` hold `{{ x: 100 }}`-style JSX. The renderer ignores them (a dial name has no spaces),
   but a future `{{x}}` in an example would stop every install with "no dial named x".
6. **README**: the layout block should gain `projects/<app>/` and `--list`, and the Control section
   should say the reader is not built yet.
7. **Foundation's `CLAUDE.md`** points at `.claude/skills/jstack/` and the `design/` folder; after an
   install its own chapters are under `project/`. A line there ("Foundation's own playbooks are in
   the skill's `project/` folder") would help; that is Foundation's commit, not this repository's.
8. **MetalForm**: its `AGENTS.md` does not mention jstack, and asks each session to close and open
   GitHub issues while its jstack copy says `board:push` waits for Josh. The adapter records both.
9. **AirformDataRoom**: local `main` is about two weeks behind `origin/main`; `test:travel` is named
   but not defined.
