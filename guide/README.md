# The jstack guide

jstack works best when you stop micromanaging the agent. You describe what you want and how you
will know it is done. `/jstack` picks the playbook, runs the other skills as the steps need them,
and shows you the evidence. This guide teaches that habit with prompts from the work we actually
do: a canvas of cards and wires, tables and panels, a CAD viewport, a sync server.

The guide lives in the jstack source repository only. It is not installed into a product
repository; the skill it describes is (`../skill/`).

What you will learn:

1. [Set up jstack](./01-setup.md). Install it into a repository and pick your models.
2. [Route work through `/jstack`](./02-the-mode.md). Give it a goal and watch it pick a playbook.
3. [Understand the code](./03-understand.md). A read-only investigation, then **how**, **why**,
   **teach** and **recall** before you edit anything.
4. [Design the change](./04-design.md). **architect**, **arena**, **swarm**, **interrogate**,
   prototypes and plans before code locks in a shape.
5. [Build and clean the change](./05-build-and-clean.md). The build playbooks, **Cleanup**,
   **tdd**, **unslop** and **no-comments**.
6. [Verify and ship](./06-verify-and-ship.md). Prove behaviour on the real app, formally verify
   what tests rarely reach, vet numbers with **benchmark-checklist**, then open a focused PR and
   drive it to merge-ready.
7. [Run work while you sleep](./07-overnight.md). Trust before loops, an overnight contract, a
   decision log you can audit, and how a lead scales past one agent.
8. [Steer with principle names](./08-principles.md). The names that redirect an agent mid-task.
9. [Make it yours](./09-make-it-yours.md). Your own mode, **correct** for repeated mistakes, the
   adapter and the dials, and how to test a skill change.
10. [Recipes and pitfalls](./10-recipes-and-pitfalls.md). Prompts to copy and mistakes to skip,
    including the ones our own repositories paid for.
11. [Interface design, end to end](./11-interface-design.md). One real surface taken through the
    **Design** playbook: picture it, score it, decide in writing, fix in order, picture it again.

Read the chapters in order the first time. After that, each stands alone.

When you are stuck, or cannot tell which skill fits, ask **help** (`../skill/skills/help/README.md`)
your question:

```text
/jstack help which skill should i use to review this branch?
```

It answers, hands you a prompt to send, and points to the skill or guide chapter the answer came
from. It does not start the work, because a jstack run spends real tokens, so you send the prompt
when you are ready. It runs only when you name it.

## If you only remember one thing

Give the agent a goal and a way to check it, in your own words:

```text
/jstack two people moving the same card at once leaves it in two places until reload. repro
first, then fix and verify with two real sessions.
```

You do not need to name a playbook or list skills. "repro first" and a checkable outcome are all
the routing signal `/jstack` needs. It matches the **Bug fix** playbook, copies the steps into the
session's task list, and calls the right skills as each step fires.

Next: [Set up jstack](./01-setup.md).
