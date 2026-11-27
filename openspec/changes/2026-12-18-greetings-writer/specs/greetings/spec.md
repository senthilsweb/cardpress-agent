# Greetings

## ADDED Requirements

### Requirement: Greetings are written by their own writer
#### Scenario: A greeting is asked for
- **WHEN** the person asks for a Diwali greeting
- **THEN** the coordinator hands it to the greetings writer, which saves a short post to the draft

#### Scenario: Other writing
- **WHEN** the person asks for a post about a report
- **THEN** the post writer takes it

### Requirement: A greeting stays short and open to every reader
#### Scenario: No details given
- **WHEN** only the occasion is given
- **THEN** the greeting is a few lines, invents no facts, and assumes nothing about how the reader celebrates

### Requirement: Headlines are offered as options
#### Scenario: First draft
- **WHEN** the greeting is saved
- **THEN** the chat offers at least two card headlines to pick from
