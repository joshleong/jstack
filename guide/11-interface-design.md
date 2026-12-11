# Interface design, end to end

Chapter 4 was software design. This chapter is how a surface looks, reads and handles: one real
interface task taken through the **Design** playbook (`../skill/playbooks/design.md`) from the
prompt to the reply. The surface is a table card on a canvas of cards and wires, the kind of
working tool jstack designs. Nothing here is about a marketing site.

The loop, as a picture:

```text
fence it, say its one question
  -> read the taste and the craft
  -> picture it (every width, day and night, every state, a close-up at 2x)
  -> critique from the pictures, one pass at a time; score seven things
  -> write the decisions (in the design document, before any style)
  -> subtract
  -> build on tokens, specimen first
  -> fix in order: what breaks use, hierarchy and alignment, density and words, polish
  -> measure one card by hand
  -> picture it again as a stranger; compare; score again
       stop: nothing above minor and no score under score_target, or look_rounds rounds done
  -> use it: mouse, keyboard, reduced motion, in the running product
  -> record it
```

## The task

```text
/jstack the table card reads as one grey mass: the header weighs the same as the rows, the column
menu spills off the card at 260 px, and at night the selected row disappears. picture it at every
width day and night, score it, write the decisions, fix it in order, picture it again, and show
me before and after with the scores.
```

The mode matches **Design**: the data and the behaviour stay, and the surface gets easier to read
and use. If the prompt had asked for a new behaviour (pinning a column), it would be a **Feature**
that runs **Design** for the part that is drawn.

## 1. Fence the surface and say what it is for

The agent names one surface: the table card, its header, its rows, its column menu, its
selection. Not the inspector beside it, not the canvas around it. It names the file and the part
of the project's design document that governs cards.

Then the one question the surface answers, in a sentence. For a table card on a shared board:
"what is in this table, and which row are we talking about?" And the object it shows: rows of one
kind of thing.

Then the jobs a person comes here to do, most frequent first, and the data each needs:

```text
1. read a value in a row             needs: the column name, the value, the row's identity
2. find a row                        needs: sort, a stable order, the selected row visible
3. point at a row for someone else   needs: selection that reads to every person on the board
4. change a column                   needs: the column menu, reachable at every width
```

Then the inventory: what this surface has that no other has, with the real names and numbers,
and every state it can be in: empty, loading, one row, ten thousand rows, a 200-character cell,
a column with no name, read-only for a viewer, offline, another person's selection.

Everything on the surface answers the question, serves a listed job, or goes. If two things
compete for first, the design is not done.

## 2. Read the taste and the craft

`../skill/design/taste.md` whole, then the chapter for the surface: `cards.md` here, with
`panels.md` for the column menu. Then the craft the findings will need:

- `design/craft/layout.md` for hierarchy, grouping, alignment and density;
- `design/craft/type.md` for label and value weights and figures that do not jump as they change;
- `design/craft/states.md` for empty, loading, error, long names and ten thousand rows;
- `design/craft/colour.md` for what the selection colour means by day and by night;
- `design/craft/words.md` for the menu's labels;
- `design/motion/principles.md` before anything moves.

Then `project.md`, "Design": the tokens and which plays each role, the specimen page, the capture
command, the widths and themes. The project's design document outranks the skill.

## 3. Picture it before touching it

The agent captures the real surface as it is, with the project's capture tool, at every width and
theme `project.md` names. For a card that might be 260, 400 and 560 px, each in day and night:
six pictures. Then the states: it presses each tab and fold, opens the column menu, selects a
row, loads the 200-character cell and the ten-thousand-row table, and checks each picture changed.
A clean run measured only the state it was shown.

It adds a close-up at 2× of the places where detail decides the read: the header's bottom edge,
one cell's inset, the selected row's edge, an icon in its box. At normal size a half-pixel hairline
and a crisp one look alike; at 2× one is grey mush.

A surface with no way to be captured gets one first: the card alone on the specimen page, or a
sample board that shows it. These pictures are the "before", kept in the evidence folder.

## 4. Look, pass by pass, and score

The critique (`../skill/design/critique.md`) runs on the pictures, never on the code, one pass at
a time: one second, squint, outlines, edges, type, icons, colour, and the rest. Each finding is one
line: where, what is wrong, which rule. Not "looks dated".

```text
header, all widths     labels and values weigh the same          type: two weights, not one
column menu, 260 px    menu spills 38 px past the card's edge    states: every width reachable
selected row, night    selection is a 1 px tint, 1.2:1 contrast  colour: marks 3:1
cells, 400 px          left edges at 4 x positions               edges: two or three, reused
every row              an outline on the header and on the card  outlines: each needs a reason
```

Then a score from 1 to 10 on each of the seven:

```text
answers its question   4
hierarchy              3
alignment              5
density                6
words                  6
narrow widths          2
states                 3
```

The column menu spilling at 260 px is something a person hits in the first minute, so every score
is capped at `first_minute_cap` (5) until it is fixed. The scores are kept with the pictures.

More than one seat can look. A critique with a ChatGPT or Gemini seat (where that CLI is signed in)
reads the same pictures blind and scores them; disagreements are where to look harder. The
rubric's other lenses help here too: cognitive load (one focus, groups of four or fewer, one
decision at a time) and a severity on each finding, P0 to P3.

## 5. Write the decisions before the styles

A short table, every row naming a token or a number on the grid. A row that cannot be filled is a
decision not yet made.

```text
anatomy        the card is the carrier; the table is the face; the header is part of the face,
               not a second box
grid           4 px; cell inset 8 / 12; two left edges (cell text, numeric column right edge)
type roles     header labels: small, second weight, ink-soft; values: body, ink; figures tabular
colour         one accent: selection; by day the focus colour at a tint, by night a lighter
               fill with a 1.5 px edge; no other hue on the card
what moves     the column menu: a short ease-out from its anchor; nothing on keyboard selection
only this has  the row others are pointing at: the person's own colour on the row's left edge
```

A decision that changes the surface's look or layout goes into the project's design document now,
before the build, so the next session does not undo it. This is the rule our history paid for:
Creation's look changed about six times in seven weeks with no written decision, and a surface
restyled twice without one is not restyled a third time. The agent stops and asks what it is for.

## 6. Subtract first, then extend

Before adding anything: remove the outline on the header (the face needs no second box), the
second shadow on the card, the caption that restates the column name, the icon before every
label. Then look on the specimen page for the component that already does what is needed. A new
component needs a reason the existing one cannot hold.

## 7. Build on tokens only, specimen first

No colour, size, radius, duration or easing that is not a token or derived from one. A value the
system lacks is added to the tokens, named for its role, with its night value. The changed card
is shown alone on the specimen page, narrowest width first, before a board uses it.

## 8. Fix in order

1. What breaks use: the menu spilling at 260 px (it opens inward from the card edge and scrolls
   inside itself), the night selection that disappears, the ten-thousand-row table that blocks
   scrolling.
2. Hierarchy and alignment: two weights in the header, two left edges, insets equal on all sides.
3. Density and words: the row height that fits the jobs, the menu's labels.
4. Polish: the menu's motion, the hairline at 2×.

Motion follows `design/motion/`: the menu enters with an ease-out from where it was opened, short
enough to feel immediate; it can be closed while it opens (`design/motion/interrupt.md`); nothing
animates on a keyboard shortcut; with reduced motion it appears without travel. The change only
animates `transform` and `opacity`, so it stays off the main thread
(`design/motion/performance.md`).

## 9. Measure

The project's design gates run (a test that fails on a raw colour, a contrast check, whatever
`project.md` lists). Then the arithmetic by hand on one card: insets equal on all sides, baselines
on the grid, hit targets 24 px or more (44 on a phone), text contrast AA, marks and the selection
edge 3:1.

## 10. Picture it again, as a stranger, and compare

The same captures as step 3: the same widths, themes, states and close-ups. Before and after side
by side, the critique passes again, the scores again:

```text
                       before  after
answers its question     4       8
hierarchy                3       8
alignment                5       9
density                  6       8
words                    6       8
narrow widths            2       8
states                   3       7
```

A change that raises no score and removes no finding is reverted. The pass stops when the critique
finds nothing above minor and no score is under `score_target` (8), or after `look_rounds` (3)
rounds. Here "states" is still 7, so the agent takes another round on the ten-thousand-row state,
or stops at the round limit and says what is left. A design that was never looked at is reported
as not looked at.

## The close-up at 2×

The second look repeats the close-ups. This is where an agent's eye is weakest at normal size:

- a hairline drawn at half a pixel, grey at 1×, mush at 2×;
- text on a fractional position, soft at 2×;
- an icon centred by its box but not by its weight;
- a one-pixel step between the header's edge and the first cell;
- a selection edge that overlaps the card's corner radius.

Each is a finding with a rule, like any other.

## Day and night

Night is not an inversion. Each decision row is checked in both themes: does the selection still
read at 3:1, does the accent still mean one thing, do the inks keep their steps, does a shadow that
carried depth by day have a replacement at night (a lighter face, a hairline)? Then the whole
surface in greyscale: is every state still told apart without colour?

## Use it

A design that only works at rest is not finished. In the running product, not only on the
specimen page: select a row, sort, open and close the menu fast, drag the card, resize it through
every width, do it all with the keyboard, then with reduced motion on, then with a second person
on the board pointing at a different row. Where the project has a native window as well as a
browser edition, the check runs where people use it; the reply says which surface each result came
from. Vision spent about 30 commits catching up on native-window checks after the evidence had
come from the browser.

## Doing the whole job on the surface

The prompt named three problems. The surface had more, and the job is the surface:

- Every state in the inventory is pictured and judged, not only the one in the bug.
- Every width and both themes, not the one in the screenshot you were sent.
- Every instance of the pattern on this surface: if the header was wrong, the column menu's
  header is checked too.
- A fix that repeats on three surfaces becomes a shared component or a rule in the design
  document, in the same change, with a check where one can hold it.
- Findings outside the fence (the inspector beside the card) are written down where `project.md`
  says, not silently fixed and not silently dropped.

What the agent does not do is widen the fence on its own. The whole job means the whole surface,
not the whole application.

## Record it

Before and after pictures with synthetic content, the scores and the hand measurements in the
project's evidence folder, dated, by slice; the decisions in the design document; the change in
the log. Where the owner's review gave a rule, his words go into the design document dated and
quoted, and the general form is proposed to the jstack source.

## The reply

```text
the table card: "what is in this table, and which row are we talking about?"
what changed for you: the header reads as labels, the menu stays on the card at 260 px, the
selected row reads at night.
decisions: (the table above), written in the design document, cards row.
scores before -> after: 4/3/5/6/6/2/3 -> 8/8/9/8/8/8/7. states still 7: ten thousand rows scroll
but the header does not stay; written on the board.
gates: design test green, contrast check green. hand measure: insets 8/12 all sides, targets
28 px, selection edge 3.4:1 at night.
pictures: evidence/<date>_table-card/ (6 before, 6 after, 8 close-ups).
used: mouse, keyboard, reduced motion, two people, in the browser edition. not checked in the
native window.
```

The scores before and after are the argument. The pictures are the evidence. What was not checked
is said.

Back to the [guide index](./README.md).
