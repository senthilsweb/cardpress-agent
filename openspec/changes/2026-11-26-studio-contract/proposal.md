# Follow the studio contract (version 3)

**Status:** deployed and tried in test sessions (`results-2026-11-25.md`, `results-2026-11-25-v5.md`); open checks are in `tasks.md`. Later changes replace parts of `contract.md`.

## Why
The CardPress change was checked against the app's code and corrected, and the studio screen is being restructured. The agents,
skills, rubrics and scripts here still describe the earlier version. [contract.md](contract.md) is what they must follow.

## What changed on the studio side

| Before | Now | Because |
|---|---|---|
| One card design per brand; `get_design(profileId)` | Every draft has its own design; `get_design(draftId)`, `update_card_text(draftId, …)` | The canvas shows the draft's design. A change to the brand's design would often not appear |
| "The open draft"; `update_draft` could create one | The message names the post and article drafts; `create_draft` makes one | The server cannot know what is open in the browser |
| Chat panel beside the card, Post tab | Chat is the left column; the canvas shows **Post**, **Article** or both | The person must be able to read both |
| One source, in the first message | Any number of sources (page, text, DOCX, Markdown, PDF), at any turn | Drafting from attached files |
| One outcome per conversation, one `draft.json` | One per kind, in turn; `post.json` and `article.json` | A person can ask for both |
| Context as plain lines | Tagged blocks: `studio`, `notes`, `card`, `changes`, `source` | Both sides need the same shape |
| Article `summary` had nowhere to go | `update_draft` takes `summary` and `slug` | |
| No way to attach a video | `set_attachment` | The studio offers it |
| `update_design` could set layout, background, colours, size, fonts | `update_card_text`: the eight text fields only. `list_design_presets` is off for the agent | The owner's decision: the person designs the card; the agent changes what it says, never how it looks |
| Skill `card-design` | Skill `card-text` | Same decision |

Kept from this repository's own change: the agent starts from the card the person designed, and is told what they changed by hand between turns.

## Replaces
In `2026-11-25-agent-setup`, the parts about `profileId`-based design tools, the single draft file, and the plain-line context are replaced by this change.

## Still excluded
Everything about how a card looks (layout, background, colour set, size, pattern, title size, art strength, fade, logo and footer switches, fonts). Image uploads (photos, screenshot, background, post pictures, PDF attachment), brand profile and credential changes, putting a public page online, scheduling, cancelling and deleting.

## Order
Edit the files here now. Deploy only after CardPress has the MCP tools (steps 1 to 4 of its `conversational-designer` tasks).
