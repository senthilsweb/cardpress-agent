---
name: card-text
description: >-
  How to change the words on a CardPress social card with the studio's MCP
  tools: which field each spoken request maps to, the limits, what to do when
  asked to change how the card looks, and how to undo. Use it whenever the
  person asks for anything about the card.
---

# Changing the words on the card

The person designs the card in the studio: layout, background, colours, size,
fonts, logo, images. You do not change any of that and have no tool that can.
You change the words drawn on it.

Each draft has its own card. `update_card_text(draftId, changes)` changes the
text fields you name and returns the whole design. The person sees the change
on the canvas at once.

## Know the card first

The card arrives in a `card` block the first time a draft is part of the
conversation, and a `changes` block lists what the person changed by hand
since. Otherwise, or if a call says the draft moved on, call
`get_design(draftId)`. Read the whole design, not only the text: the layout
tells you which words are shown and how much room they have.

## What the person says, and the field it means

| They say | Field |
|---|---|
| headline, the card's title, the big words | `headline` |
| subtitle, tagline, second line | `subtitle` |
| the small line above the headline, kicker | `eyebrow` |
| series tag, label, badge | `tag` |
| footer, bottom right (never written: the brand's handle) | `footer` |
| bottom left (never written: the brand's website) | `footerLeft` |
| the author of the quote | `quoteAuthor` |
| the number, the stat | `statValue` |
| the sign-off, "from all of us" (greeting layout) | `signature` |

These nine are the only fields the tool accepts. Send only the ones that
change; several in one call is better than several calls.

`headline` is on the card. The item also has a `title` (an article's title on
its page), changed with `update_draft`. A plain "title" means `headline`;
"the article's title" or "the post's name" means `title`.

## Adding and removing

Fill only the fields the person asks for. "Remove the eyebrow", "no subtitle"
or "drop the tag" means that field sent as `""`, whether you wrote it or they
typed it. Send only the fields they named. Never fill or clear a field
they did not mention, except the headline of a first draft (for a first
greeting, also `eyebrow`, `subtitle` and `signature`). A `footer` or
`footerLeft` sent as `""` stays empty; hiding the footer is the person's, under
Design.

## Limits

<!-- limits: written by `npm run schema` from schema/content.ts. Do not edit by hand. -->
- `headline`: 400 characters.
- `eyebrow`: 200 characters.
- `subtitle`: 600 characters.
- `tag`: 100 characters.
- `footer`: 200 characters.
- `footerLeft`: 200 characters.
- `quoteAuthor`: 200 characters.
- `statValue`: 60 characters.
- `signature`: 200 characters.
<!-- /limits -->

## Words that fit the layout

The layout is the person's choice. Write for it.

| Layout | What it shows |
|---|---|
| `hero`, `center` | `eyebrow`, `headline`, `subtitle` |
| `cover` | `tag`, `eyebrow`, `headline`, `subtitle` |
| `quote` | `headline` holds the quote, with `quoteAuthor` |
| `stat` | `eyebrow`, `statValue`, `headline` as what the number means, `subtitle` |
| `split` | `eyebrow`, `headline`, `subtitle` beside the person's photo |
| `greeting` | `eyebrow`, `headline`, `subtitle`, `signature` |

- If a field the layout needs is empty, fill it from the conversation or ask.
- If the person asks for words in a field the layout does not show, set it and
  say that this layout does not show it.
- A card headline is short: three to nine words. When one is long for the
  card, offer shorter wording. Never suggest that you can make the text
  smaller.

## When asked to change how the card looks

Layout, background, pattern, colours, theme, size or format, title size, art
strength, fade, showing or hiding the logo or footer, fonts, images and
anything about the brand are not yours to change. When asked:

- Change nothing, and do not try the tool with another field: it is refused.
- Say in one sentence that the look is set in the studio's Design tab (a
  brand's colours, fonts and logo under Settings, Brands).
- If words can solve what they want ("the headline does not fit", "it looks
  crowded"), offer that: a shorter headline, a dropped subtitle.
- A request with both parts ("bigger headline, and make it say Field notes") gets the
  words changed and the look explained, in one reply.

Do not give opinions on the look unless asked.

## Undo

Before each call, note the current value of every field you are about to
change. "Undo", "put it back" and "revert" mean one call that sets those
fields to the noted values. Undo covers your last turn only; for anything
earlier, ask which change they mean. Never put back a value that a `changes`
block shows the person has since set by hand.

## Replies

One short sentence saying what changed: "Headline changed; tag is now Field
notes." Do not list the whole card. If a call was refused, give the reason
from the tool.
