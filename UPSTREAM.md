# Upstream sources

jstack carries text adapted from three open-source skill sets. Each adapted file ends with a
`Source:` line naming where it came from. To take a later upstream change, diff the upstream path
between the commit below and the new one, apply what still holds, and move the pin.

| Source | Licence | Pinned commit | What jstack took |
|---|---|---|---|
| [pstack](https://github.com/cursor/plugins/tree/main/pstack), Lauren Tan | MIT (`LICENSE-pstack`) | `8b41f6814e682e6c9614ab8537724a0dc72bdc3a` of `cursor/plugins` | The mode, all 22 playbooks, all 24 principles, every skill, the worker file, the guide and the shape of the introduction. `automations/benny` is copied unchanged and not installed. |
| [impeccable](https://github.com/pbakaus/impeccable), Paul Bakaus | Apache-2.0 (`LICENSE-impeccable`, `NOTICE-impeccable.md`) | `bc91dceb9443dfa14e8c2f4b1e50cfeb30a8d382` | `skill/design/craft/`, `skill/design/review/` and the design reviewer roles in `skill/agents/`, rewritten from web-site design to application UI. Its CLI, browser tooling, hooks and font index are not taken. |
| [Emil Kowalski's skills](https://github.com/emilkowalski/skills) | MIT (`LICENSE-emil`) | `8191efe18fc813cc77854c0b7dc10960d18130fa` | `skill/design/motion/` and `skill/design/engineering/`. The Expo, Swift and mobile-native skills and the two "ask" skills are not taken. |

Every adapted file was changed: names, harness, examples, and the rules of `skill/writing.md`.
