# A greetings writer

**Status:** built and applied (agent version 7); no paid test is recorded. Since `2027-01-10-writing-contracts` the writer saves with `save_greeting`, not `update_draft`.

The owner's decision of 2026-11-26: greetings get their own schema and subagent, and the coordinator hands the work to it.

## Why
Greetings are short, tied to an occasion and written to different rules from LinkedIn posts. Keeping them apart keeps the
post writer simple and lets each be changed on its own.

## What changes
| Part | Change |
|---|---|
| `schema/content.ts` | `Occasion` and `GreetingRecord` models; generated schemas for the skill |
| `agents/greetings-writer.md` | New subagent. Tools: `get_draft`, `update_draft`, read and write files. No web, no shell, no card, no posting |
| `skills/greeting/` | `SKILL.md`, `house-style.md`, generated `content.schema.json` |
| `agents/social-card-coordinator.md` | Lists the subagent; hands greeting requests to it |
| `rubrics/post.md` | A greeting is judged as a short post (`2026-12-17-short-posts`) |

### The model
In `schema/greeting.ts`, apart from `content.ts`, because a greeting is saved as an ordinary post and the studio needs
no change.

```ts
Occasion = z.enum(["thanksgiving", "diwali", "new_year", "chinese_new_year", "other"])

GreetingRecord = {
  kind: "post", occasion: Occasion, occasionName?, audience?,
  title, body, altText, hashtags,
  eyebrow?,          // lead words on the card: "Happy"
  headline,          // the occasion, or the whole wish
  subtitle?,         // the message on the card
  signature?,        // who it is from; kept in the record until a card layout draws it
  headlineOptions,   // 2 to 5
  note?
}
```

| Standard | Limit |
|---|---|
| `eyebrow` | 3 words |
| `headline` | 1 to 6 words |
| `subtitle` | 160 characters |
| `signature` | 80 characters |
| `body` | 400 characters |
| `hashtags` | 0 to 5 |

With a first greeting the coordinator puts `eyebrow`, `headline` and `subtitle` on the card; other card words change
only when asked. Card layouts that place these texts as a greeting are in the studio change
`2026-12-19-greeting-layouts`.

### Hand-over
The coordinator sends greeting requests (an occasion, a wish, thanks, congratulations) to `greetings-writer` with the
draft id, the occasion, the audience, anything the person said and the brand notes. Everything else still goes to
`post-writer` or `article-writer`. A request with both a greeting and other writing is treated as an ordinary post.

The writer saves the draft and reports the `headline` and its options. The coordinator puts the headline on the card,
offers the options with `offer_choices`, and answers with `report_reply`, as for any post.

### Writing rules (the skill)
- Two to five short lines. Warm and plain. Nothing sold, no call to action, no statistics.
- Name the occasion correctly; for Chinese New Year, "Lunar New Year" when the person uses it or the audience is wider.
- Assume no one's religion or country: wish well without saying how the reader celebrates.
- A year or a date only if the person gave it.
- No emojis. First person is not required.

## The card's look
Unchanged: the person picks the background (the studio's seasonal greetings). The writer may name the matching one in its
note, and the coordinator may suggest it in `next`.

## Order of release
1. This change, with `2026-12-17-short-posts`. It needs no studio change: a greeting is saved as a post, and the first
   draft is graded with the post rubric.
2. Later, with the studio's saved greetings: the `list_greetings` tool, so saved ones are offered first
   (studio change `2026-12-14-greetings-and-picker`, part 3).

## Cost
One writer call per request, as today. No extra grading round is added.

## Open
Whether greetings need their own rubric and outcome. Suggested: no, until the shared one proves too blunt.
