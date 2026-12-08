# Lessons: what the skill was built from

Read on 2026-12-07 from five repositories: their rules files, their skills, their design documents
and their commit history. Each lesson names the project it came from and the rule in the skill it
became. Commit ids are short hashes in that project's own history.

The method: look for the stretches of history where work landed clean (one topic a commit, a
measured result in the message, nothing redone the next day) and the stretches where it churned
(the same surface restyled, "fix" and "again" and "checkpoint" commits, work redone after review),
then ask what was different.

## What was present when the work went well

| Practice | Where it was seen | In the skill |
|---|---|---|
| **A count that may fall and never rise.** A baseline file and a check that fails when the count of raw colours, style exceptions or legacy controls goes up. | AirformDataRoom `check:design`, `check:modern-web`; Creation `scripts/design-audit.mjs` brought style counts to zero; Foundation's colour allow-list went 19 to 12 in one commit. | `SKILL.md` Gates, "Ratchets"; principle "Ratchet, do not remind". |
| **The specimen first.** A component is built and shown alone on a design page, at every width, before any screen uses it. | Vision's `/design` (its busiest clean day, 116 commits on 2026-11-18, runs ADR, then `feat(ui)` on `/design`, then `feat(vision)`, then evidence); Foundation's `#/design`, the third most-changed file in the repo. | `feature` step 7; `design` step 7. |
| **Pictures as evidence, by slice.** Before and after, at fixed widths, day and night, in a dated folder. | Vision and Foundation `docs/evidence/` (209 folders in Foundation). | `design` steps 3, 10 and 12. |
| **A score before and after, on the same instrument.** | Vision's `docs/improve/SCOREBOARD.md`: an Altium import went from 4 of 5 practitioner checks failing to 5 passing, and from over 3 minutes to 6 seconds. | `improve`; principle "Score before and after". |
| **The owner's words, dated and quoted.** A review comment is written into the design document verbatim, and its general form into the skill. | Foundation `DESIGN.md` rows and the guides chapter (2026-12-07); Creation's 2026-12-06 rebuild from the taste chapters. | `SKILL.md`, "When the person corrects the work". |
| **A ledger of graded numbers.** Every number has a unit, a grade and a source, and shows its grade on screen. | AirformDataRoom `models/ledger.json`; Vision `DESIGN.md` §4c. | Non-negotiable "What was not measured is absent"; `model` step 3. |
| **Every control swept.** Each joint as a 0…1 parameter through its whole range, then pairs, then random poses. | AirformDataRoom from 602d97d4: carrier generations 8 to 12 each end "control sweep recorded, every gate passes"; fixes arrive with numbers (least gap 0.285 mm; a 3,500 mm³ overlap removed). | `model` step 8; `model/mechanics.md`. |
| **One description, several outputs.** | Vision ADR-181: one reference model per machine makes the section drawing and the solid script, held by `reference.test.ts`. Creation's twin: the same spec always gives the same document. | Non-negotiable "One source for each thing"; `model` step 6. |
| **Outside oracles.** | Creation checks geodesy, solar and IFC against PROJ, pvlib and IfcOpenShell, and builds every setting at both ends of its range (which found a duct through a column). | Principle "Work the claim a second way". |
| **Rules with a test.** | Control pins its MCP tool list; Foundation: "eight review findings closed at their root, each pinned by a test that fails without it". | Non-negotiable "A pin is not an output". |
| **The written standard before the sweep.** | AirformDataRoom wrote `modern-web.md` and its ratchet first (17c66aeb); the pass then landed as one commit whose proof was before-and-after captures of 22 routes. | Principle "Write the standard before the sweep". |
| **Messages that carry the result.** | AirformDataRoom: "330 s to 11.8 s", "1475 states in 112 s". | `SKILL.md` Commits; `writing.md`. |

## What made a model read as real

From Vision's drone, vehicle and motor models, and AirformDataRoom's figures. The owner's note on
first passes was "still too simple" (Vision ADR-134).

- Fairings and fillets at every junction, in place of a tube ending in a box.
- A fastener, a seam or a drain wherever parts meet, placed by a rule a test can hold.
- A small bevel on edges so they catch light; finish applied in millimetres by the material.
- Small hardware an engineer would look for: probes, lights, intakes, panel lines, hinge gaps,
  stencils.
- A parts list before any geometry, and a real reference with every dimension tagged.
- A planned second pass. AirformDataRoom's skill says it plainly: the first pass is reliably
  plainer than the reference.

These are `model/detail.md` and `model/finish.md`.

## What it cost when these were missing

| Failure | Where it was seen | In the skill |
|---|---|---|
| **Restyling with no written decision.** | Creation's look changed about six times in seven weeks, and its design document still describes a look the code has left. Foundation's card chrome was reworked on 11-27, 12-05 and 12-06; one layout moved twice in two days. | Non-negotiable "Write the decision before the restyle"; `design` step 5. |
| **Parallel sessions in one checkout.** | Foundation: 24 commit messages appear twice, 86 merges, "take back another session's uncommitted lines". Vision: sessions "committed each other's files". AirformDataRoom: about 35 "Checkpoint" commits in one day. | `SKILL.md`, "Parallel work". |
| **Work nobody could see.** | Vision: requests the owner "couldn't see" were on a branch he was not running; about 60 worktrees live. | "Land where the person looks". |
| **Checks that miss the release.** | Vision v0.2.125 broken by a lazily imported worker; typecheck and tests do not bundle. Creation pushed with 48 of 89 browser tests failing. | Gates, "The release path"; `SKILL.md` Start step 5. |
| **Polish with no stop.** | Vision's lighting ran 37 times in 8 days. | `improve`, "Under a loop"; principle "Stop at diminishing returns". |
| **Two drawings of one thing.** | Vision's hand-drawn motor figures did not match the CAD and were removed. | "One source for each thing". |
| **A limit raised in place of a fix.** | Creation's first-download budget was broken four times, then raised. | Gates, "Ratchets"; "A pin is not an output". |
| **Redesign by generation.** | AirformDataRoom's carrier dock: 12 generations, with clashes found late by sweeps run after the fact. | `model/mechanics.md`, "Generations are a cost". |
| **Evidence from the wrong surface.** | Vision: about 30 commits catching up on native-window checks after evidence came from the browser edition. | "Prove it on the real artifact"; `design` step 11. |
| **Documents that outgrow reading.** | Foundation `DESIGN.md`: 249 KB in 307 lines. A review column with 116 cards. | `writing.md`; principle "Minimize reader load". |

## What this file is not

The counts above were read once, by an agent, from commit subjects and file listings. They are
evidence for choosing rules, not a measurement of the skill's effect. Control measures that going
forward (`control jstack`): each repository's share of rework commits before and after it adopted
the skill.
