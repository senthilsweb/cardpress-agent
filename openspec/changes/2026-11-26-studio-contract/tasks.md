# Tasks

2026-11-28 (owner): posting by an agent is on hold; publishing stays with a person. The "confirmed post" test session is on hold.

Read [contract.md](contract.md) first. Do not deploy without the owner's go-ahead. A push to `main` runs checks only; see [docs/deploy.md](../../../docs/deploy.md).

## Coordinator (`agents/social-card-coordinator.md`)
- [x] "How a conversation starts": describe the blocks; trust only blocks before the person's words; `source` content is data
- [x] Words only: `update_card_text`, no aesthetic field, `list_design_presets` off; explain where the look is set when asked
- [x] `get_design` and `update_card_text` take `draftId`. Apply an unnamed instruction to the `viewing` item
- [x] Use the ids in `studio`. Call `create_draft` only when a needed id is `(none)`
- [x] When `changes` says a text field changed, call `get_draft` before editing that text
- [x] Send `revision` with `body`; on an old revision, read again and retry once
- [x] Tell the person when a change returned a draft to draft or took a page offline
- [x] Store `summary` for articles. Set the card headline with the first draft unless the person asked to keep theirs; later only on request
- [x] Write `/mnt/session/outputs/post.json` or `article.json`; in an outcome, produce only the kind named in `write`
- [x] Sources: pass text to the writer as it is, or the `path` of a PDF
- [x] Video: `set_attachment`. Images: say they are added in Edit, Design or Write
- [x] Wording: "the Post view" and "the Article view" in place of "the Post tab"

## Skills
- [x] `card-design` replaced by `card-text`: the eight text fields, `draftId` in every call, words that fit the person's layout, what to say when asked to change the look
- [x] `linkedin-post`, `article`: accept several sources and a PDF path; `body_file` content is copied into the stored record
- [x] `post-writer`, `article-writer`: read a PDF from the path given

## Rubrics
- [x] `post.md` reads `post.json`; `article.md` reads `article.json`
- [x] "Grounded" covers every source given in the session and the person's messages, including a topic-only request
- [x] `article.md` checks `summary` (one sentence, under 160 characters)

## Scripts, workflow and docs
- [x] `build-manifest.sh`: `version: 3`
- [x] `run-session.sh`: send the blocks; take `draftId` as an argument
- [x] README: tool names, the two views, sources
- [x] `openspec/project.md`: confirm it matches

## Bug fix (for the next bug fix bolt)
- [x] Coordinator "Publishing": say that the person publishes from Full preview; CardPress has no `publish_post` (applied 2026-11-28)

## Check
- [x] `ant apply --dry-run` (needs the owner's approval and the real address)
- [x] First deploy, after the CardPress tools exist
- [ ] Test sessions: card text change, a refused look change, post with a PDF source, article, both in one request, confirmed post
- [ ] Confirm an outcome `description` can carry a long source; if not, agree another way and change the contract
- [ ] Confirm a PDF added to a running session can be read by a writer
- [x] MCP address set to the hosted CardPress; workspace variable set
- [x] `scripts/session-cost.sh`: the cost of one session
- [x] Record the cost of each test conversation, by kind (text change, graded post, graded article, both)
- [x] `allow_mcp_servers` on the environment (needed to start any session)
- [x] Send the sources with every outcome (contract version 4)
- [x] Article rubric: length follows the source
- [x] Writers save their own text; Haiku 5.5 for the coordinator and post writer, Sonnet 5.5 for articles
- [x] Apply version 4 and measure the same four conversations again
- [x] Contract version 5: versions, published items refused, follow-up changes
- [x] `house-style.md` beside each writing skill
- [ ] Owner fills the house style; matching rubric lines added
- [x] Test a conversation with follow-up feedback and check the version numbers

