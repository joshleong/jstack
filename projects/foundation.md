# This project: Foundation

Form Industries' shared, zoomable grid where people, apps and agents work on cards, sections and
wires.

## Read first

`CLAUDE.md` (the invariants), `SPEC.md` §3 and §7 for the area, `DESIGN.md` for anything drawn, and
the area's doc in `docs/`. Those rules outrank this skill. If the work is a plan-board card, move
it to Doing in `docs/plan.json` before the first edit.

## Layers

A board's shape lives once, in `packages/protocol`. The server parses at the route or socket and
trusts inside. The client draws what it is given.

## Rules that bind

- A write path, a route or a tool keeps its `request_id`, its `confirm`, its viewer check and its
  person-only gate through every change, and the test in `apps/server/test` that pins each one
  passes unchanged.
- The repo is public. Never commit `.private/`, a token, a sealed key, a person's data or anything
  under `data/`. A commit message or doc never describes an unfixed security gap.
- A push to `main` is a desktop release. `npm run plan:push` writes public issues. Both wait for
  the person.

## Gates

- Every change: `npm test` and `npm run typecheck`. Before a commit: `npm run check`.
- Server: the route or tool's test in `apps/server/test`, including the area's invariant tests.
- Behaviour across people, layouts or frames: the matching spec in `apps/client/e2e`
  (`npm run e2e -w @foundation/client -- <spec>`). A surface that animates: `PERF_GPU=1 … -- frames`.
- Docs: SPEC §3 status and §7 say what is now true, in the same change.

## Design

- **The contract:** `DESIGN.md` (§5 Card chrome is the standard every card keeps; §9 is the
  checklist for any new interface). Tokens in `packages/ui/src/tokens.css`, shown live on `#/design`.
- **Roles to tokens:** ground `--paper`; carrier `--color-panel`; face `--paper-raised` /
  `--color-raise`; hairline `--line`, `--line-strong`; ink `--ink`, `--ink-soft`, `--ink-faint`;
  type `--text-11` … `--text-40`; space `--space-1` … `--space-7`; corners `--radius-paper`,
  `--radius-card`, `--radius-pane`; data `--viz-1` … `--viz-8`; states `--color-ok`, `--color-warn`,
  `--color-bad`; an agent `--color-agent`; motion `--dur-*`, `--ease-*`.
- **How the carrier applies here:** a card shows no bar at rest. Its carrier is its chrome: the bar
  that slides up out of the top edge and the tray that slides down out of the foot
  (`components/ObjectFrame.tsx`).
- **Rules:** blue is focus and the one forward action by day; at night the room is greys and white
  with orange or yellow only for indicators; violet always means an agent; one `backdrop-filter`
  per composited region; a slide, never a fade, for card chrome; one selection ring; a guide is a
  1.5 px hairline (`design/guides.md`). Never a hex or `rgba()` in a component
  (`apps/client/test/design.test.ts`; its allow-list may only shrink).
- **Specimen and capture:** the component on `#/design` first. `npm run dev`, open
  http://localhost:1430 (`?rafshim` in a hidden pane), in day and in night; a panel at 260, 400
  and 560 px.
- **A rule the owner gives in review** goes into `DESIGN.md` in the row for that surface, dated,
  with his words quoted and the numbers that were built. Keep the row short: replace what it
  supersedes, do not stack passes.

## Records

Evidence in `docs/evidence/<date>_<slice>/`. SPEC §3 and §7. The plan board, `docs/plan.json`:
prefer finishing a card in Review to starting a new one.

## Commits

One plain sentence of what changed for a person, as in `git log`, saying how it was checked. Each
commit passes `npm test` and `npm run typecheck`. Commit only when the person asked; push and open
a PR only when they asked for that. A worktree starts from `origin/main`: fast-forward to local
`main` first.

## The jstack source

`C:\Dev\jstack`. Install with `node install.mjs C:\Dev\Foundation --project foundation`.
