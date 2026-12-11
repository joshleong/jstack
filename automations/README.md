# Automations

Read this before using anything in this folder. Nothing here is installed by `install.mjs`, and nothing here runs.

## benny

`benny/` is pstack's dormant "benny" pack, copied unchanged from pstack (Lauren Tan, MIT, `cursor/plugins` at commit 8b41f68; the notice is in `LICENSE-pstack`). It defines two Cursor Automations for a Slack issue channel: one triages each new report into a single thread reply and a tracker issue, and the other reproduces a confirmed bug through the real UI and may open a draft pull request with before-and-after proof.

- **Cursor only.** It depends on Cursor Automations (routines and their triggers), Cursor's Slack and tracker integrations, and `.cursor/` paths. Claude Code has no equivalent, so none of it can run from jstack as it stands.
- **Not installed.** The installer does not copy it into any repository, and no jstack skill reads it.
- **Kept as the reference** for an issue-triage automation: if we build one on our own stack, start from `benny/FOR_AGENTS.md` (the intent) and the two skills under `benny/skills/`, which carry the rules worth keeping: thread-only replies, fail closed when configuration is missing, duplicate search before a new ticket, a repro twice through the real UI before any fix, verifying an existing PR instead of competing with it, and draft pull requests only.

A port to Claude Code would also have to keep jstack's rule that messaging anyone, pushing and merging wait for a person. Do not edit `benny/`: it stays a verbatim copy so it can be compared with pstack's next release.
