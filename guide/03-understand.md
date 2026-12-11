# Understand the code before changing it

Editing code you do not understand is how subtle regressions ship, for the agent as much as for
you. Agents usually fail in one of two ways: they misread what you want, or they lack the context
to do the work right. [What goes in a prompt](./02-the-mode.md#what-goes-in-a-prompt) handles the
first. This chapter handles the second.

jstack gives you four ways in. **how** explains what the code does now. **why** digs up the
reasons it is shaped that way. **teach** blends both into one explanation. **recall** rebuilds
your own recent context on a topic. Each makes the agent explain itself in words you can check,
which is how you supervise an agent that may know the code better than you do.

The order, as a picture:

```text
what does it do now?        -> how      (reads the code)
why is it like this?        -> why      (reads the record: commits, PRs, decision records)
I need to understand it     -> teach    (how + why, one explanation, picture by picture)
where was I?                -> recall   (your own sessions + the shared record)
someone else's branch       -> Session pickup playbook
```

## Start with a read-only investigation

When the cause is unclear, ask for findings, not a fix:

```text
/jstack investigate why the sync server drops a session every few hours. give me what we know,
what data you used, and your best hypotheses. don't change any code yet.
```

"don't change any code yet" routes this to the **Investigation** playbook
(`../skill/playbooks/investigation.md`). It traces the code, brings in **why** for questions about
motive, and returns a cited explanation. For a choice between options, it returns a
recommendation with a table of trade-offs. Asking "what data you used" makes the agent separate
evidence from guesses. When the findings point at a fix, start the fix as a new task.

Before it reads code, the mode reads `project.md` and the area document it points to. In our
repositories that document often answers the question outright: a SPEC section, a design record,
an invariant with a test that pins it. An agent that skips it rediscovers the rule by breaking it.

## Trace behaviour with **how**

```text
/jstack how do we merge two people's moves of one card? is there a write per card when a whole
section moves?
```

Ask the question you actually have. **how** (`../skill/skills/how.md`) reads the code and answers
at the level of a senior engineer onboarding you: the runtime flow, the key types, the parts that
are not obvious. It starts one read-only worker that explores and writes the explanation, so the
file dumps stay out of your conversation.

## Dig up history with **why**

```text
/jstack why does a card's chrome slide instead of fade? does the reason still hold?
```

**why** (`../skill/skills/why.md`) answers from the record, not the code. It reads the commits and
PR discussions that introduced the code and each later change, the project's design document and
its decision records, and other sources when that trail is thin. The answer cites what the
authors wrote, marks the agent's own inferences as inferences, and says what the record does not
answer, because "nobody wrote down why" is itself an answer.

In our repositories the design document often holds the owner's words, dated and quoted. **why**
quotes them rather than paraphrasing, and keeps its own reading apart.

The two compose. "do why first, then how" is a good prompt when you suspect the history explains
the mess.

## Actually understand it with **teach**

```text
/jstack teach me how this PR changes reconnects. convince me it fixes the cause and not the
symptom.
```

**teach** (`../skill/skills/teach.md`) is for when a summary is not enough. It runs **how** and
**why** (for a small change, maybe one of them) and builds a plain explanation, picture by
picture. "Convince me" is worth reusing: it turns the explanation into an argument you can test
instead of a tour.

It works on the agent's own choices too:

```text
/jstack teach me why you put port geometry in the protocol package and not the client. what did
you trade off?
```

Teaching helps the agent as much as you. An agent that has to explain its work must read the code
and back each claim with evidence, instead of stating it and moving on.

## Rebuild your own context with **recall**

```text
/jstack recall catch me up on the table card work from last week.
```

**recall** (`../skill/skills/recall.md`) reads your own recent Claude Code sessions for this
repository (they are under `~/.claude/projects/<slug>/`) plus the shared record (the tracker, the
board, the evidence folders, prior fixes) and hands back a brief on where things stand and what is
next. Your old sessions hold context a fresh agent lacks, so start new work on an old topic by
loading it first:

```text
/jstack recall my work on wire routing from yesterday, then read this bug report.
```

To resume one specific session's work, use Session pickup, below.

## Take over prior work with Session pickup

When another agent, or you last week, left a branch mid-flight:

```text
/jstack take over this branch. read the decision log, work out what's done, and continue from
there. don't redo finished work.
```

The **Session pickup** playbook (`../skill/playbooks/session-pickup.md`) treats the prior trail as
authoritative. It rebuilds the branch state and decisions, names the resume point, and checks
inherited claims against the original goal instead of deriving everything again. A note left by
the **Pause safely** playbook is the best thing it can find.

**Pitfall:** do not skip these because "the agent will read the code anyway". An agent that starts
editing without a traced model tends to fix the symptom at the first plausible spot. **how** first
is cheaper than the second bug.

Next: [Design the change](./04-design.md).
