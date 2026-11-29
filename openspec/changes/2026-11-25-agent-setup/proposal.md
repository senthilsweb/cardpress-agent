# Agent setup: coordinator, two writers, rubrics

**Status:** built; first deployed under `2026-11-26-studio-contract`. Kept as the record of the first design.
**Partly replaced** by `2026-11-26-studio-contract`: follow that change first. In particular the agent no longer designs the card: it changes the card's words only, and the skill is `card-text`. Later changes also replaced the posting (`publish_post`; a person publishes), the models (see `tiers/tiers.json`) and the manifest.

## Why
CardPress's chat is answered by one agent that can only suggest text. The aim is an assistant that designs the card by conversation, writes posts and articles to a checked standard, remembers a brand's preferences and can post. CardPress's project notes already expect the agents to live in their own repository.

## What changes
- A coordinator agent with CardPress's MCP tools, and two writer agents it delegates to.
- Three skills: how to change the card, how to write a post, how to write an article.
- Two rubrics, used as outcomes for the first draft of a conversation.
- An environment with no network, and a vault for the CardPress key.
- A deploy workflow (plan on pull requests, apply on merge) and a manifest that CardPress reads.
- A script to start a test session without CardPress's chat.

## Decisions
- **Plain files:** `ant apply` and the CardPress key in a vault. (First written to deploy from GitHub; now deployed by hand, `docs/deploy.md`.)
- **Only the coordinator has studio tools.** The writers read untrusted source text, so they get a brief and return JSON, with file reading and nothing else.
- **MCP, not custom tools.** The tools are CardPress's MCP server, so an outside agent and this one use the same tools with the same rules. The cost: CardPress must be reachable on public https, and local development needs a tunnel.
- **The grader is the platform's.** "Outcome with a rubric" uses Managed Agents outcomes: a separate grader with its own context scores each round. There is no fourth agent file; the rubrics in `rubrics/` are what is tuned.
- **Outcomes for the first draft only.** A draft is one checkable deliverable. "Make the title bigger" is conversation and is not graded, so design turns stay fast and cheap.
- **Graded from a file.** The coordinator writes each stored draft to `/mnt/session/outputs/draft.json`, because the grader cannot call the studio.
- **Posting asks by default.** `publish_post` is `always_ask`. CardPress turns it into `always_allow` for a session when it is configured to post without asking, so the choice is the server owner's and is not in the prompt.
- **`propose_content` is off for this agent.** It writes the draft directly; proposals stay for outside agents.
- **No Anthropic memory store.** Notes are rows in CardPress, reached with `list_memories`, `save_memory` and `delete_memory`.
- **Workflow runs off.** One post or article at a time needs no fan-out.
- **`claude-opus-5-5` for all three.** The writers do the work that is judged; a cheaper model there is a later, measured choice.
- **The manifest carries rubric text,** so CardPress needs no access to this repository's files or the Files API.

## Out of scope
- Scheduling posts, images, networks CardPress cannot post to.
- Scheduled runs (no `deployments/`): every session is started by a person in the chat.
- Per-person vaults: CardPress creates those itself.
