# This project: MetalForm

A community fabrication site for Hawaiʻi (laser, bending, PCBs, harnesses, 3D printing, routing)
where members submit jobs and the shop works them from a desk, with a 1:1 twin of the shop and the
MetalForm desktop app. Josh is the director; he reads `docs/CHANGELOG.md`, the evidence and the
site, and is not watching live.

## Read first

`AGENTS.md` whole, then `docs/SPEC.md` (what and why, phases, §5 the invariants, §7 acceptance),
`docs/DESIGN.md` for anything drawn, `docs/ARCHITECTURE.md`, `docs/DATA_MODEL.md`,
`docs/IMPLEMENTATION_PLAN.md` (phases and tracks), `docs/BACKLOG.md` (the board, generated), the
last three entries of `docs/CHANGELOG.md`, and `docs/TWIN_SPEC.md` for machines, the floor or the
production queue (`docs/TOTAL_FAB_PLAN.md` for the fabrication manager). This is not the Next.js
you know: read the relevant guide in `node_modules/next/dist/docs/` before writing code. Those
rules outrank this skill.

Before choosing work: `npm run board:pull` so the local board matches GitHub, a 3 to 5 sentence
gap assessment against the current phase's acceptance criteria, then the card in Now, else the top
of Next, unless the assessment found something worse (open it as a card at the top of Next with a
one-line reason). Move the card to Now (`status:now`) when you start.

This project's own chapter is installed beside this file: `project/design.md`, the Graphite and
Obsidian palette, what a card is here (ADR-031), the floor, panels, and the passes and tells
particular to MetalForm.

## Layers

- `lib/`: the zod schemas and the domain. A service's spec schema lives in its module
  (`lib/services/`, one module per service plus `registry.ts`); jobs, events and quotes in
  `lib/jobs/types.ts`. UI and API import the same schema (`SPEC.md` §5.5). The domain logic in
  `lib/twin/`, `lib/jobs/` and `lib/services/` stays pure.
- `app/api/`: route handlers. Every mutation is JSON (or multipart) over fetch, validated by
  `lib/http.ts` `body()` (same-origin, size cap); no server actions.
- `lib/store/`: the `Store` interface with `local.ts` and `supabase.ts`; store access only through
  `getStore()`, never `supabase.from()` in a component or route.
- `components/ui/`: design-system primitives, shown on `/design` first. Pages are thin server
  components that render one client component when interactive.
- `apps/fabform/`: the MetalForm desktop app (Tauri 2 and Vite; SolidForm on SolidCraft).
- `lib/fab/`: DXF, Gerber and STL readers; the parts vendored from Vision stay line for line with
  upstream except imports (ADR-003, ADR-027).
- `lib/farm/`: the print farm; `bridge/` runs on a shop PC (`npm run farm`).
- Auth is checked twice: `proxy.ts` (cookie only) and `lib/session.ts` in every page and handler.

## Rules that bind

- **The `SPEC.md` §5 invariants:** the server computes money (a client number is a preview, never a
  price); keys never reach clients (`SUPABASE_SERVICE_ROLE_KEY` and `SESSION_SECRET` only in
  `import "server-only"` modules; the setup portal shows "set · …last4"); works with no database
  (the local store in `.data/`, and the desk says so); files are private (only `/api/files/[id]`,
  only to the owner or the shop); one schema per thing; nothing paid runs implicitly (money moves
  only after a member slides to approve a shop-issued quote); bright, not dark; no placeholder that
  pretends (estimates say "Estimate", stubs say they are stubs); every live number says where it
  came from (`machine · sensor · operator · model · demo`) and its age; the twin proposes and never
  commands; learned coefficients change prices only when a superadmin accepts them (ADR-024).
- **What waits for Josh:** `npm run board:push`, `git push`, merging a PR, deleting real data.
  Decisions he must make are `decision` cards in Waiting on Josh; proceed with your recommendation
  meanwhile. Where the spec is ambiguous, take the option that keeps member data safest and money
  most explicit, and record it in `docs/decisions/`.
- **Views never take the scroll:** any pan or zoom surface zooms only on `isZoomWheel` (⌥, Ctrl or
  ⌘ and the wheel, or a pinch) and shows `<ZoomHint />`.
- **Adding a service:** a module in `lib/services/` implementing `ServiceDef`, one line in
  `registry.ts`, a sample in `/api/samples` if it reads files, a test in `tests/`. Nothing else
  should need to change.
- Sound (`lib/sound.ts`) is synthesised, optional, never before a gesture. Springs from
  `lib/motion.ts` write to styles, never React state per frame. Every effect has a reduced-motion
  branch.
- `C:\Dev\AirformDataRoom` and `C:\Dev\Vision` are references; never edit them.
- Never end a session on a red build or a half-applied migration.

## Gates

Run the gates the change touches, in order, and fix before moving on:

- **Every change:** `npm run typecheck && npm run lint && npm test`. A failing baseline test outside
  the change (for example `#168`, the xTool Windows reserved port 8329) is reported accurately in
  one line, never hidden.
- **Build:** `npm run build` before finishing a multi-file or route change.
- **Use it:** `npm run dev`, and in a browser submit a job and work it on the desk before calling UI
  done.
- **Interface:** tokens only (`app/globals.css` `--color-*`; no raw hex or `rgba()` in components).
  A new or changed primitive appears on `/design` first. Chromium screenshots in Day and Night at
  1280 px (and 390 px for member, public and job views).
- **Layout and WCAG:** `tests/theme-tokens.test.ts` and `tests/ui-usability.test.ts` pass;
  `npx playwright test e2e/layout.spec.ts` (`lib/layout-audit.ts` at 1280, 900 and 390 px) finds no
  overlapping text and no horizontal overflow.
- **Database:** every new table or column lands in a numbered idempotent migration in
  `supabase/migrations/` (never edited after it has run anywhere real; RLS on with no policies), the
  types in `lib/`, both stores (`local.ts` and `supabase.ts`), `lib/seed.ts`, and
  `docs/DATA_MODEL.md`, in the same change.
- **The desktop app:** `npm run solidcraft`, then `npx tauri build` inside `apps/fabform/`.

## Driving the app

- **As a person:** `npm run dev` (Next on http://localhost:3000) on the local test store in
  `.data/` (`METALFORM_STORE=local` pins it); a test member at `/login` and the shop at
  `/admin/login`, with the test values in `README.md`, are two people.
- **As the browser suite:** `npm run e2e` builds into `.next-e2e/`, keeps a fresh `.data-e2e/`,
  serves on `E2E_PORT` (3299), one worker, Stripe and Supabase blank.
- **As the desktop app:** `npx tauri dev` in `apps/fabform` with WebView2's debugging port 9222
  open, then `npm run app:drive -- --out <dir>`; it never presses a machine control.
- **The cheapest repro:** `npx vitest run tests/<name>.test.ts`.
- **Sharing the machine:** a second dev server takes its own port and `METALFORM_DIST_DIR`.
- **Stand-ins:** `scripts/stripe-standin.mjs` (no card charged), `npm run farm:standin` (printers).
- **Never started by an agent:** `npm run farm` (the shop PC's bridge), `board:push`,
  `release -- publish`, a live Stripe key.

## Design

- **The contract:** `docs/DESIGN.md` (§0 and ADR-031), `docs/SPEC.md` §5, `docs/TWIN_SPEC.md`, and
  `lib/design-language.ts`. New primitives go in `components/ui/` and `app/globals.css`, appear on
  `/design` (`app/(site)/design/page.tsx`) first, then in screens.
- **Rules a test enforces:** WCAG AA contrast and no legacy tan or raw hex
  (`tests/theme-tokens.test.ts`, a ratchet); DOM, CSS, security and accessibility regressions
  (`tests/ui-usability.test.ts`); no overlap and no overflow (`e2e/layout.spec.ts`).
- **Capture:** Chromium, Day and Night, 1280 px and 390 px.
- The palette, what a card is, the floor, the panels and the passes: `project/design.md`.

## Model

The twin (`docs/TWIN_SPEC.md`): every machine state carries `source` and `at`; lasers trace
`prepareLaser`'s cut order, brakes fold `planBends` flanges, printers grow their plate, and Forecast
plots real queue items and setup changeovers. The twin proposes; it never commands a machine.

## Records

- `docs/CHANGELOG.md`, newest first (Changed, Evidence, Limits / next).
- Evidence in `docs/evidence/<yyyy-mm-dd>_<slice>/` with a `README.md` saying what was tested and
  what is still missing; test output in the changelog entry.
- The roadmap board: GitHub issues on `joshleong/metalform`, mirrored to `lib/board/board.json`
  (schema in `lib/board/types.ts`) and shown at Setup → Roadmap. Columns: Now (`status:now`), Next
  (`status:next`), Waiting on Josh (`status:waiting`), Later, Done (closed). Each card's body ends in
  "Accept: …". `npm run board:pull` brings GitHub down (GitHub wins) and rewrites
  `docs/BACKLOG.md`; never edit `BACKLOG.md` by hand (`npm run board:md` regenerates it).
- Close each finished card's issue with a comment naming the commit and the evidence, and open a
  card for every bug found and every follow-up (`AGENTS.md` §0, step 7). `npm run board:push`,
  which writes the whole local file to GitHub, waits for Josh.
- `docs/TWIN_SPEC.md` and `docs/TOTAL_FAB_PLAN.md` when status or milestones advance. A finished
  slice leaves `docs/IMPLEMENTATION_PLAN.md`; the changelog keeps it.

## Commits

A message that matches the changelog entry, by `writing.md`, one slice a commit; then
`npm run board:pull` and commit the regenerated backlog. Pushing waits for Josh.

## The jstack source

`C:\Dev\jstack`. Install with `node install.mjs C:\Dev\MetalForm --project metalform`; check with
`--check`. MetalForm's copy lives in `.agents/skills/jstack` (Codex); the installer also writes
`.claude/skills/jstack`, which Claude Code reads (`CLAUDE.md` points at `AGENTS.md`). `AGENTS.md`
does not name jstack yet.
