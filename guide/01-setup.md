# Set up jstack

In this chapter you install jstack into a repository, pick which models it uses, and run a first
task. Setup is one command in the jstack source and a short conversation in the repository.

## Install it into a repository

jstack is not a plugin. It is a folder of text that `install.mjs` copies into each repository, so
every repository runs the same skill and none of them carries a copy that drifts. From the jstack
source checkout:

```sh
node install.mjs C:\Dev\Foundation --project foundation
```

It writes `C:\Dev\Foundation\.claude\skills\jstack` (and `.agents\skills\jstack` where the
repository has an `.agents\skills` folder):

- everything under `skill/`, with each dial's value written into the text;
- the repository's adapter, `projects/foundation.md`, as `project.md`, and
  `projects/foundation/`, when it exists, as `project/`;
- a `VERSION` file: the version from `jstack.toml`, the project, and two digests (what it was
  installed from and what was written).

It replaces the folder whole, so a file deleted from the source disappears from the repository
too. Nothing is fetched and nothing is committed. Review the diff in the repository and commit it
there, by that repository's rules: in a repository where a push to main is a release, the commit
waits for the person like any other.

To see whether a repository's copy is current without writing anything:

```sh
node install.mjs C:\Dev\Foundation --project foundation --check
```

It prints `current`, `differs` or `missing` for each target and exits 1 unless all are current.
`differs` means one of three things: the source moved on, a dial changed, or someone edited the
installed copy by hand. Control's jstack view tells them apart (chapter 9).

A repository with no adapter yet: copy `projects/_template.md` to `projects/<name>.md`, fill it in
([Make it yours](./09-make-it-yours.md#write-the-adapter) shows how), then install.

## Pick your models

In the repository, in Claude Code, run:

```text
/jstack setup
```

**setup** (`../skill/skills/setup.md`) finds the models the `Agent` tool can start on this
machine, asks how much reasoning to spend, shows you each role (code workers, judgment, the review
panels, the swarm workers), and asks what you want. Answer the questions. It writes
`~/.claude/rules/jstack-models.md`, a small rule file Claude Code loads into every new session,
so the role lines are in context for every later run. It never writes the role lines into a
repository, `CLAUDE.md` or `AGENTS.md`. If you used pstack before, it starts from your pstack
model rule and leaves that file alone.

The defaults, from `../skill/harness.md`:

- Code, prose and judgment run on Opus at `xhigh`.
- Mechanical edits, verifiers and swarm workers run on Opus at `high`.
- Read-only search and bulk reading (mapping an area, parsing a transcript or a trace) run as an
  `Explore` agent or on Sonnet.
- No role runs above `xhigh`.
- Fable runs only when you name it for a task, or after two Opus runs of the same brief failed
  their check. Difficulty alone never qualifies, and the reply says which reason applied.
- ChatGPT (through the Codex CLI) and Gemini (through the Gemini CLI) are optional seats on a
  review panel. A seat runs only when its CLI is signed in on this machine. **setup** checks, and
  a seat that cannot run is left out and named, never replaced by a second Opus run under another
  label.

A smaller budget lowers each role one step and spends fewer tokens. You only override what you
care about: a role with no line keeps its default, and deleting a role's line restores it. A
rerun of **setup** keeps any role you set to something other than the default. When a default
changes in a new jstack version, a file written before still pins the old default until you run
**setup** again; that run replaces the old defaults it recognises, tells you which, and keeps your
other choices. To drop a pin it does not recognise, delete that line or the file first.

## Accept the verification offer, or do not

At the end, **setup** looks for a way to prove the app's behaviour in this repository: a verify
skill, an end-to-end suite, a driver for the native window, or the way `project.md` says to drive
the app. If it finds none, it offers once to make one with **create-verification-skill**
(`../skill/skills/create-verification-skill/README.md`).

Say yes and it writes a repository-local skill under `.claude/skills/verify-<app>/` that teaches
agents to drive the app the way a person does (open a board, drag a card, wire two ports, resize
a panel), and proves the skill works once before handing it over. Say no and setup moves on. You
can run it any time; [Verify and ship](./06-verify-and-ship.md#create-a-project-verification-skill)
covers it.

If you are new to jstack, say yes. An agent that can check its own work keeps going until the
check passes. An agent that cannot hands every result back to you to check by hand. Of everything
in this guide, a working verification path pays off the most.

Then it offers once to make a formal verification skill with
**create-formal-verification-skill**, unless the repository has one. Tests check the cases someone
thought to write. A formal check covers one property of your code ("two people moving one card
always converge to one position") in every case within a stated scope. Say yes for a sync server,
a reconnect path, a job queue or a parser, where a bug is costly and tests rarely reach the case
that breaks. Otherwise say no, and run it later if that changes.

After setup, start a new session so it starts from the written choice.

## Keep the cost in check

jstack spends extra tokens on workers and review panels. That is the price of the rigour. To spend
fewer:

- Run **setup** again with a smaller budget. A strong model in the lead with cheaper workers is a
  good split.
- Shorten a panel. Each seat is one agent.
- Keep `/jstack` for work that needs rigour. A one-line obvious edit does not.
- Read-only sweeps go to `Explore` agents or Sonnet; the lead keeps the conclusion, not the file
  dumps (**Guard the Context Window**).

The lead says how many agents it started. If that number surprises you, say so; it is a dial you
set in words.

## Run your first task

Pick something real but small, and describe it the way you would to a colleague:

```text
/jstack add a "copy as CSV" action to the table card's menu. the table's data shape does not
change. verify by pasting into a spreadsheet and comparing row counts.
```

Watch the task list. Its first items are the matched playbook's steps copied in verbatim, the
**Feature** playbook for this prompt. Before the first edit it runs the base checks `project.md`
names; if one already fails, it says so in one line.

From here you can type normal follow-ups. Once `/jstack` is invoked its text stays in the
conversation, so `continue` and `do it` are enough. After the conversation is compacted, or in a
new session, invoke it again.

Next: [Route work through `/jstack`](./02-the-mode.md).
