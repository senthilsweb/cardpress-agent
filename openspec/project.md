# Social Card Agent

The Claude Managed Agents behind the assistant in CardPress (`social-card-studio`). Defined in Markdown and YAML and applied with `ant apply`; no application code.

- **Agents:** `social-card-coordinator` (talks to the person), `post-writer`, `article-writer` and `greetings-writer` (brief in, short report out; their only studio tools are `get_draft`, `get_writing_guide` and their kind's save tool: `save_post`, `save_article` or `save_greeting`).
- **Tools:** CardPress's MCP endpoint, called as the signed-in person. This repository defines no tools of its own. If the agent needs something the MCP server lacks, CardPress is changed first.
- **Quality:** the first draft of each kind (post, article) is an outcome scored against a rubric in `rubrics/` (must-pass criteria, points, a pass mark of 80 percent). A greeting is graded with the post rubric. Conversation turns are not graded.
- **The card's look is the person's.** The agent reads the design and changes only the words on it (`update_card_text`). It has no tool for layout, colours, background, size, fonts or branding.
- **State:** none here. Conversations, drafts, designs and brand notes live in CardPress's database. No Anthropic memory store.
- **Publishing:** a person publishes, in the studio. No agent posts, schedules, cancels or deletes; posting by an agent is on hold (2026-11-28).
- **Contract with CardPress:** `agent-manifest.json`, version 9 (ids, tiers, MCP address, content schema, writing guides, rubric texts and pass mark), built by `scripts/build-manifest.sh`. CardPress reads it; nothing else is shared.
- **Secrets:** the CardPress key, kept in a vault; the Anthropic key, in a git-ignored `.env`.
- Deploy: by hand, `docs/deploy.md`; the lock file and manifest are never committed. Test: `scripts/run-session.sh`.
- Changes: `openspec/changes/<date>-<slug>/` (proposal.md, tasks.md, specs/).

## Interface with CardPress
CardPress owns the contract. It is [version 6](https://github.com/senthilsweb/cardpress/tree/main/openspec/changes/2026-12-02-conversational-designer) (copied here in `openspec/changes/2026-11-26-studio-contract/contract.md`), changed by [version 7](https://github.com/senthilsweb/cardpress/tree/main/openspec/changes/2027-01-06-brand-assistant-settings), [version 8](https://github.com/senthilsweb/cardpress/tree/main/openspec/changes/2027-01-10-writing-contracts) and [version 9, scored grading](https://github.com/senthilsweb/cardpress/tree/main/openspec/changes/2027-01-11-scored-grading). Where they differ, the newest wins, over the copy and over older text here.
