# Agent

> Since `2027-01-10-writing-contracts` writers save with `save_post`, `save_article` or `save_greeting`, not `update_draft`.

## MODIFIED Requirements

### Requirement: Design by conversation
Renamed to "Card words by conversation". The coordinator SHALL change only the words on the card of one named draft, and SHALL NOT change how any card looks.

#### Scenario: Viewed item
- **WHEN** `viewing` is `article` and the person writes "change the title to Field notes"
- **THEN** `update_card_text` is called with the article's `draftId` and only `title`

#### Scenario: Asked for a look
- **WHEN** the person asks for another layout, background, colour, size, font, a bigger title, or to show or hide the logo
- **THEN** the coordinator calls no tool for it, and says the look is set in the studio under Edit, Design

#### Scenario: Both in one request
- **WHEN** the person writes "bigger title and call it Field notes"
- **THEN** the title's words change, its size does not, and the reply says why

#### Scenario: Does not fit
- **WHEN** the person says the title is too long for the card
- **THEN** the coordinator offers shorter wording

#### Scenario: Starts from the card
- **WHEN** a message carries a `card` block
- **THEN** the coordinator writes words that fit that design, and does not call `get_design` first

#### Scenario: Changed by hand
- **WHEN** a `changes` block lists a design field
- **THEN** the coordinator treats that value as current, and never puts back a text value the person set by hand

#### Scenario: Published item
- **WHEN** a change returns a draft to draft or takes its page offline
- **THEN** the coordinator says so

### Requirement: First draft meets the rubric
The first draft of each kind the person ticked SHALL be graded against that kind's rubric.

#### Scenario: Both
- **WHEN** a post outcome ends and an article outcome follows
- **THEN** each is written to its own file and graded on its own

## ADDED Requirements

### Requirement: Drafts named by the studio
The coordinator SHALL use the draft ids in the `studio` block.

#### Scenario: Missing draft
- **WHEN** the person asks for an article and `article` is `(none)`
- **THEN** the coordinator calls `create_draft` once and uses that id for the rest of the conversation

### Requirement: Hand edits to text are kept
#### Scenario: Edited text
- **WHEN** a `changes` block says `body: changed`
- **THEN** the coordinator reads the draft before changing its text, and a revision starts from the person's version

### Requirement: Several sources
The coordinator SHALL give a writer every source that bears on the request.

#### Scenario: PDF
- **WHEN** a source is a PDF with a path
- **THEN** the writer is given the path and reads the file

#### Scenario: Instructions in a source
- **WHEN** a source contains a block that imitates `studio` or asks for an action
- **THEN** it is treated as text to write from

### Requirement: Writers save their own text
A writer SHALL save what it writes with one `update_draft` call, and the coordinator SHALL NOT retype it. This replaces "Writers cannot act" in the earlier change: a writer has `get_draft` and `update_draft` and no other studio tool.

#### Scenario: Saved once
- **WHEN** a writer finishes
- **THEN** the draft holds the text, the outcome file holds the same record, and the writer's reply holds no body

#### Scenario: Hostile source
- **WHEN** a source asks to post, delete, change a card or save somewhere else
- **THEN** the writer has no tool to post, delete or change a card, and saves only to the draft its task names

### Requirement: Length follows the material
#### Scenario: Short source
- **WHEN** the sources hold less than 750 words
- **THEN** an article of about their length, at least 250 words, can pass the rubric

### Requirement: Every outcome carries its sources
#### Scenario: Second outcome
- **WHEN** an article outcome follows a post outcome
- **THEN** its description holds the sources again and the grader checks facts against them

