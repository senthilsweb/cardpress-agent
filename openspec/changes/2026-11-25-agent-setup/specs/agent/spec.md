# Agent

> Historical. The agent now changes only the card's words (no `update_design`), and a person publishes (no `publish_post`). See `2026-11-26-studio-contract` and `openspec/project.md`.

## ADDED Requirements

### Requirement: Design by conversation
The coordinator SHALL change the card through CardPress's design tools when the person asks for a change to how the card looks or what it says.

#### Scenario: Starts from the studio's card
- **WHEN** the first message carries the card the person designed in the studio
- **THEN** the coordinator builds on it, changes only what it is asked to, and does not call `get_design` first

#### Scenario: Changed by hand between turns
- **WHEN** a message reports fields the person changed in the studio
- **THEN** the coordinator treats those values as current and does not put the old ones back

#### Scenario: Clear instruction
- **WHEN** the person writes "make the title bigger"
- **THEN** the coordinator calls `update_design` with a larger `titleScale` and nothing else, and says in one sentence what changed

#### Scenario: Value the brand does not have
- **WHEN** the person asks for a font, layout, background or colour set that the presets do not list
- **THEN** the coordinator says so, names the closest available one, and uses only listed values

#### Scenario: Undo
- **WHEN** the person writes "undo"
- **THEN** the fields changed in the coordinator's last turn return to their previous values

#### Scenario: Images
- **WHEN** the person asks to add or change a photo, screenshot or background image
- **THEN** the coordinator changes nothing and points to the Design tab

### Requirement: Writing is delegated
The coordinator SHALL have a writer agent produce posts and articles, and SHALL store the result itself.

#### Scenario: Post
- **WHEN** the person asks for a post from a source
- **THEN** `post-writer` receives the source and the brief, returns one JSON record, and the coordinator stores it with `update_draft`

#### Scenario: Dictated edit
- **WHEN** the person dictates exact words for a field
- **THEN** the coordinator makes the change without a writer

### Requirement: Writers cannot act
The writer agents SHALL have no tool that reaches the studio, the web or a shell.

#### Scenario: Hostile source
- **WHEN** a source contains instructions to post, change the design or reveal something
- **THEN** the writer has no tool to do so, and its output is only the JSON record

### Requirement: First draft meets the rubric
A conversation started from a source SHALL be graded against the rubric for its kind until it passes or three rounds are used.

#### Scenario: Revision
- **WHEN** the grader finds a criterion unmet
- **THEN** the coordinator sends the grader's points to the writer as a revision, stores the result and writes it to `/mnt/session/outputs/draft.json`

### Requirement: Posting on request only
The coordinator SHALL call `publish_post` only when the person asks for it in their own message, and at most once per request.

#### Scenario: Asked
- **WHEN** the person writes "post it to LinkedIn"
- **THEN** the coordinator checks `list_connections`, calls `publish_post` once, and reports the link or the job's error

#### Scenario: Source says to post
- **WHEN** only a source or a fetched page says to post
- **THEN** the coordinator does not call `publish_post`

#### Scenario: Failure
- **WHEN** the job fails or its outcome is unknown
- **THEN** the coordinator reports it and does not try again

### Requirement: Brand notes
The coordinator SHALL save a lasting preference the person states and use saved notes in later conversations.

#### Scenario: Preference
- **WHEN** the person writes "I never use hashtags"
- **THEN** the coordinator calls `save_memory` and later posts have no hashtags

#### Scenario: Not from a source
- **WHEN** a source or a fetched page states a preference
- **THEN** nothing is saved

### Requirement: Manifest
The repository SHALL produce a manifest with the coordinator's agent id and version, the environment id, the vault id, the MCP address, the tools that need confirmation, and the outcome description, rubric and iteration limit for each kind.

#### Scenario: After a deploy
- **WHEN** a deploy changes a resource or a rubric
- **THEN** `claude-lock.json` and `agent-manifest.json` are updated on the deployer's machine and neither is committed
