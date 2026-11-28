# CardPress Agent

The agents behind the assistant in [CardPress](https://github.com/senthilsweb/cardpress),
a studio for social cards and the posts that go with them. You design the card
in the studio; then, by talking, you set what it says ("change the title to
..., put the series name in the tag"), have a post or an article written from
a page or your notes, and say "post it". The agent changes words, never how
the card looks.

It runs on [Claude Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview)
and is defined entirely in Markdown and YAML: no application code. Anthropic
hosts the agent loop; CardPress hosts the chat, the canvas and the data.

## How it works

```mermaid
flowchart TD
    U["Person in the CardPress chat"] --> C["social-card-coordinator"]
    C -->|"get_design, update_card_text, save_post, save_article, save_greeting, save_memory"| M["CardPress MCP endpoint"]
    M -->|"live events"| S["Canvas in the open studio"]
    C -->|"source and brief"| P["post-writer"]
    C -->|"source and brief"| A["article-writer"]
    C -->|"occasion and brief"| G["greetings-writer"]
    P -->|"post as JSON"| C
    A -->|"article as JSON"| C
    R["Outcome grader with a rubric"] -.->|"revise or pass"| C
    P & A & G -->|"get_writing_guide"| M
    U -->|"publishes"| L["LinkedIn"]
```

- **Four agents.** The coordinator talks to the person. The three writers get a
  brief, save what they write straight to its draft and report back, so the
  text is written once. A writer has three studio tools: read a draft, read
  the brand's writing guide and save the text. It cannot post, change a card
  or delete anything, and every version it replaces stays in the draft's
  history.
- **A brand's own style.** A guide written in CardPress (Settings, Writing
  guides) takes the place of `house-style.md` for that brand. The record
  format, limits, tools and safety rules stay.
- **First drafts are graded.** The first post and the first article you ask
  for are each an [outcome](https://platform.claude.com/docs/en/managed-agents/define-outcomes):
  a separate grader checks the draft against [rubrics/post.md](rubrics/post.md)
  or [rubrics/article.md](rubrics/article.md) and sends it back for revision,
  up to three rounds, one after the other when you ask for both. Later turns
  are ordinary conversation. Sources can be web pages, text, Word, Markdown
  or PDF files.
- **Tools are the studio's own.** Everything the agent does goes through
  CardPress's MCP endpoint, as the signed-in person. The agent holds no
  LinkedIn credential; CardPress posts.
- **A person publishes.** No agent can post: the person does that in the
  studio.
- **Memory is in CardPress.** Conversations and the notes the agent keeps
  about a brand are rows in CardPress's database (SQLite or Turso), not in an
  Anthropic memory store.

## Set it up

You need a CardPress server on a public https address, an
[Anthropic Console](https://platform.claude.com) account with Managed Agents,
and the [`ant`](https://platform.claude.com/docs/en/api/anthropic-cli) (2.x)
CLI, `jq` and Node 24.

### 1. Point the coordinator at your server

In the four files under [agents/](agents) the address is `https://cardpress.fly.dev/mcp`. Replace it in all four
with your own server's address followed by `/mcp`. Anthropic calls that address from its side, so
`localhost` does not work; on a laptop, use a tunnel.

### 2. Make a CardPress key

In CardPress, open **Account settings, API keys** and make a key with the
**Agent** scope. It starts with `cpk_`. This is the key for test sessions and
single-user installs; with accounts on, CardPress makes one per person by
itself.

### 3. Your keys

Put them in `.env` in this folder (git-ignored):

```sh
ANTHROPIC_API_KEY=...
ANTHROPIC_WORKSPACE_ID=wrkspc_...
```

### 4. Deploy

```sh
npm ci && npm run check && npm test
set -a; . ./.env; set +a
export ANTHROPIC_CUSTOM_HEADERS="anthropic-workspace-id: $ANTHROPIC_WORKSPACE_ID"
ant apply --dry-run agents tiers environments vaults skills   # read the plan first
ant apply agents tiers environments vaults skills             # leave out `tiers` for Standard only
scripts/add-vault-key.sh                                # stores the CardPress key (macOS)
scripts/build-manifest.sh                               # writes agent-manifest.json
```

`ant apply` writes `claude-lock.json`, the ids of what it created. Git ignores
it: keep a copy somewhere private. Without it the next apply creates new
agents instead of updating yours.

### 5. Tell CardPress

```
CARDPRESS_AGENT=cma
CARDPRESS_AGENT_MANIFEST=<path to agent-manifest.json, or its contents>
CARDPRESS_PUBLIC_URL=https://<your server>
ANTHROPIC_API_KEY=...
```

The manifest holds your agent, environment and vault ids and the rubric texts.
It has no keys. Git ignores it too.

### 6. Try it without the chat

```sh
scripts/run-session.sh chat    <profileId> <draftId> "change the title to Ship less, learn more"
scripts/run-session.sh post    <profileId> <draftId> notes.txt
scripts/run-session.sh article <profileId> <draftId> notes.txt
```

Take the draft id from the studio or from the `list_drafts` tool. Keep the
studio open on that brand and watch the item change. Each test session is
capped at $2.

### What a conversation costs

One conversation is one session. When it has gone quiet:

```sh
scripts/session-cost.sh <session-id> "a design change"
```

It prints the list cost (public rates, to the cent), running time and tokens,
per agent too, and adds a row to `private/costs.csv`.

To release an update, check it and go back, follow [docs/deploy.md](docs/deploy.md).

## Changing things

- **What it may change on a card:** [skills/card-text/SKILL.md](skills/card-text/SKILL.md).
  Words only. The look (layout, colours, background, fonts, branding) is set
  in the studio and CardPress refuses the agent anything else.
- **How it writes:** [skills/linkedin-post](skills/linkedin-post/SKILL.md) and
  [skills/article](skills/article/SKILL.md).
- **What "good" means:** the two files in [rubrics/](rubrics). Each line is
  graded on its own, so keep every criterion something a reader can check.
- **Models:** the coordinator and `post-writer` use `claude-haiku-5-5`,
  `article-writer` uses `claude-sonnet-5-5`, `greetings-writer` `claude-haiku-5-5`. Change `model.id` in an agent
  file to use another, and measure with `scripts/session-cost.sh`.
- **Tiers:** the same agents on stronger models, for CardPress to offer per brand. Standard is the models above;
  Strong (Sonnet 5.5, articles on Opus 5.5) and Best (Opus 5.5) are in [tiers/tiers.json](tiers/tiers.json), generated
  with `npm run tiers`. Stronger models cost more.
- **More than a few pieces at once:** workflow runs are off
  (`workflows: {type: disabled}` on the coordinator), so it handles one post
  or article at a time. Turn them on only if you want batches, and give each
  session a budget when you do.

Apply again after a change. An agent change makes a new agent version;
conversations already open keep the version they started with.

## Content schema

[schema/content.ts](schema/content.ts) describes every field of a post and an article once, in Zod: limits, who writes
it and the writing standard. Change it there, then:

```sh
npm install
npm run schema -- --studio ../social-card-studio   # writes every generated file, and CardPress's copy
npm test && npm run check
```

The limits blocks in the rubrics and skills, and `content.schema.json` beside each skill, are written by that command.
Do not edit them by hand: the tests and `build-manifest.sh` fail when they are stale.

## Files

- [agents/](agents): the four agents (YAML frontmatter is the config, the body is the system prompt).
- [skills/](skills): `card-text`, `linkedin-post`, `article`, `greeting`.
- [rubrics/](rubrics): what the grader checks a first draft against.
- [schema/](schema): the content models and the files generated from them.
- [environments/](environments), [vaults/](vaults): the sandbox (no network) and the credential container.
- [scripts/](scripts): build the manifest, start a test session.
- [.github/workflows/check.yml](.github/workflows/check.yml): checks the schema and the generated files.
- [openspec/](openspec): what this repository is for and the changes made to it.

## Security notes

- No key, token, brand content or source text belongs in this repository.
  `.env`, `private/`, `claude-lock.json` and manifests are git-ignored.
- The CardPress key lives in an Anthropic vault and is added to requests to
  your MCP address only, outside the sandbox. The agents never see it.
- Source pages and pasted text are data. The writers that read them can only
  read and save drafts (every replaced version is kept), and the coordinator's
  posting tool waits for a person.
- Conversations, sources and brand notes are sent to Anthropic and kept in the
  session history until the session is deleted.

## License

[MIT](LICENSE).
