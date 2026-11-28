# Tiers: the same agents on stronger models

**Status:** asked for by the owner on 2026-11-28; built, not applied.

CardPress lets an administrator choose a tier per brand
(`2027-01-06-brand-assistant-settings` there). A session can replace only the coordinator's model, never a writer's, so
a tier is a whole set of agents.

| Tier | Coordinator | Post and greetings writers | Article writer |
|---|---|---|---|
| Standard (`agents/`) | Haiku 5.5 | Haiku 5.5 | Sonnet 5.5 |
| Strong | Sonnet 5.5 | Sonnet 5.5 | Opus 5.5 |
| Best | Opus 5.5 | Opus 5.5 | Opus 5.5 |

- Strong and Best are generated from `agents/`; only the models and the path to the skills differ.
- Manifest version 7 lists the applied tiers. CardPress must be deployed first.

## Writing guides
- Writers call `get_writing_guide`; a brand's guide replaces `house-style.md`.
- Our style lines in the rubrics are marked, so CardPress can put a brand's guide in their place.
- The manifest carries the house styles and rules, which CardPress shows beside a brand's guide.
- The coordinator no longer says it can post.

## Tasks
- [x] Writing guides: skills, writers' tools, rubric marks, manifest; the publishing correction
- [x] Generator, check and tests; manifest version 7; docs
- [x] Preview of the apply: 8 agents to create, nothing else changed
- [ ] Apply and set the manifest (ask first)
- [ ] One real session on a stronger tier (ask first: it costs money)
