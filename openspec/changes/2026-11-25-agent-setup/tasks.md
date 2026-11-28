# Tasks

2026-11-28 (owner): posting by an agent is on hold; publishing stays with a person. The "confirmed post" test session is on hold.

- [x] Agents: `social-card-coordinator`, `post-writer`, `article-writer`
- [x] Skills: `card-design`, `linkedin-post`, `article`
- [x] Rubrics: post, article
- [x] Environment (no network) and vault
- [x] Deploy workflow: plan, apply, key into the vault, manifest, lock file pull request
- [x] `scripts/build-manifest.sh`, `scripts/run-session.sh`
- [x] README and project notes
- [ ] Set the real MCP address in the coordinator
- [ ] `ant apply --dry-run` against the real workspace (not run: needs the owner's approval and the address)
- [ ] First deploy (blocked on CardPress `2026-12-02-conversational-designer`, steps 1 to 4)
- [ ] Test sessions: a design conversation, a graded post, a graded article, a confirmed post
- [ ] Check the field table in `card-design` against CardPress's `update_design` once it exists
- [ ] Tune the rubrics on ten real drafts
