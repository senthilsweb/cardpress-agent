# Social Card Agent

The Claude Managed Agents behind the assistant in CardPress (`social-card-studio`). Defined in Markdown and YAML and applied with `ant apply`; no application code.

- **Agents:** `social-card-coordinator` (talks to the person), `post-writer`, `article-writer` and `greetings-writer` (brief in, short report out; their only studio tools are `get_draft` and `update_draft`).
- **Tools:** CardPress's MCP endpoint, called as the signed-in person. This repository defines no tools of its own. If the agent needs something the MCP server lacks, CardPress is changed first.
- **Quality:** the first draft of each kind (post, article) is an outcome graded against a rubric in `rubrics/`. Conversation turns are not graded.
- **The card's look is the person's.** The agent reads the design and changes only the words on it (`update_card_text`). It has no tool for layout, colours, background, size, fonts or branding.
- **State:** none here. Conversations, drafts, designs and brand notes live in CardPress's database. No Anthropic memory store.
- **Posting:** only "post now", only through CardPress's `publish_post`, which waits for the person's confirmation by default. No scheduling, cancelling or deleting.
- **Contract with CardPress:** `agent-manifest.json` (ids, MCP address, rubric texts, tools that need confirmation), built by `scripts/build-manifest.sh`. CardPress reads it; nothing else is shared.
- **Secrets:** the CardPress key, kept in a vault; the Anthropic key, in a git-ignored `.env`.
- Deploy: by hand, `docs/deploy.md`; the lock file and manifest are never committed. Test: `scripts/run-session.sh`.
- Changes: `openspec/changes/<date>-<slug>/` (proposal.md, tasks.md, specs/).

## Change order
The interface with CardPress is `openspec/changes/2026-11-26-studio-contract/contract.md`; where older text here differs, the contract wins.

1. agent-setup (this repository, the agents, skills, rubrics, deploy)
2. studio-contract (edit the files to contract version 2)
3. Blocked on CardPress `2026-12-02-conversational-designer` steps 1 to 4: first deploy and a real conversation
