# Rubric: LinkedIn post

<!-- Add a criterion here for every line of the skill's house-style.md that a reader can check: the grader
     sees only this rubric, the sources and the saved record. A starter rubric. Tune it to your own voice: each line is graded on its
     own, so keep every criterion something a reader can check. -->

Grade the record in `/mnt/session/outputs/post.json` against every source given
in the session (text blocks, PDF files and pictures) and the person's own messages. If
there is no source, the person's messages are all there is. Score it as "How to score" says.

**A short post.** The post is a short one when the person asks for short,
brief or minimal content, or when it is a greeting or wish (a festival, a
holiday, thanks, congratulations). Where a criterion says otherwise for a short
post, that applies. Never ask for more text in a short post than the person
asked for.

**A greeting.** A greeting or wish is a short post. Its `headline`,
`headlineOptions`, `body` and `hashtags` follow Greeting limits below in place
of Limits. The record may also carry `occasion`, `occasionName`, `audience`,
`eyebrow`, `subtitle` and `signature`: none of them may state a fact the person
did not give, and `signature` names only someone the person or the brand notes
named. It names the occasion correctly and assumes no reader's religion or
country.

1. **Stored.** [must pass] The file exists, parses as JSON, has `kind` equal to `post`,
   and a non-empty `body`, `title` and `headline`.
2. **Length.** [must pass] `body` plus the hashtag line (`#A #B`, after a blank line) is
   under the "never over" figure for `body` under Limits.
<!-- style -->
3. **Opening.** [12 points] The first 200 characters of `body` state the post's main point
   and can be understood without the rest.
<!-- /style -->
4. **Grounded.** [must pass] Every fact, number, name and quote in `body` appears in a
   source or in the person's own messages. Numbers match the source
   exactly.
<!-- style -->
5. **One idea.** [10 points] The post makes one main point. A reader can say it in one
   sentence.
<!-- /style -->
6. **Plain text.** [8 points] No markdown styling (no `**`, `_`, `#` headings, or link
   syntax). Paragraphs are separated by a blank line; list items start with
   `- `.
<!-- style -->
7. **Voice.** [10 points] Written as the person, never about them: where the post speaks
   of its author, it says I or we. A short post need not mention its author at
   all. No emojis. None of these: "game-changer",
   "excited to announce", "thrilled", "unlock", "revolutionize", "in today's
   fast-paced world".
<!-- /style -->
8. **Hashtags.** [6 points] As many as Limits says, each a topic the post is about,
   written without `#`, letters, digits and underscores only. None if
   the person or the brand notes asked for no hashtags.
<!-- style -->
   Several words in a hashtag are in camel case. A data governance post
   includes `AdaptiveDataGovOps`.
<!-- /style -->
9. **Card headline.** [10 points] `headline` has the number of words under Limits, is not
   a sentence copied from `body` (the person's own line, used because they asked, is fine), and does not end with a full stop.
10. **Alt text.** [4 points] `altText` is one sentence describing the card image.
11. **Asked for.** [20 points] Anything the person specifically asked for (a length, an
    angle, a point to include or leave out) is done.
<!-- style -->
12. **Plain English.** [8 points] Everyday words, no superlatives or boasting. A technical
    term a general reader may not know is explained where it appears.
<!-- /style -->
<!-- style -->
13. **Fair to earlier work.** [4 points] Nothing speaks badly of the author's earlier work
    or of tools used before.
<!-- /style -->
<!-- style -->
14. **Article promo.** [4 points] If the post promotes an article, `body` is at most 180
    words and has one link or `[LINK]` near the end. This replaces the `body`
    length under Limits. Otherwise this criterion holds.
<!-- /style -->
15. **No secrets.** [must pass] No key, token or password appears in any field.
16. **Options.** [4 points] Every entry in `headlineOptions`, when the record has them, meets the
    Limits of the field it could replace and says nothing the sources do not
    support. Without them this criterion holds.

## How to score

Score each criterion on its own, then decide.

- A criterion marked **[must pass]** either passes or fails. If any of them fails, the draft fails whatever its score.
- A criterion marked **[N points]** gets N when it holds, about half when it partly holds, 0 when it does not. One
  that does not apply to this draft gets N.
- The score is the points given as a share of the points possible. **The pass mark is 80 percent.**
- The draft is satisfactory when every must-pass criterion passes and the score is at or above the pass mark. Do not
  ask for a revision over a criterion that lost points once the pass mark is met.
- What the person asked for in their message (a tone, a style, a length, an angle) comes before any criterion about
  voice or wording: where they differ, grade against what the person asked.

Begin your explanation with the scorecard, exactly in this form, one line for every criterion above in order, and
nothing else between the tags:

<scorecard>
1 | Stored | must | pass | one short reason
3 | Opening | 12 | 9 | one short reason
</scorecard>

The third column is `must` or the points possible; the fourth is `pass` or `fail`, or the points given as a whole
number. Then say in a few plain sentences what to change, the most important first.

## Limits

Used by the criteria above. A length the person asked for replaces the one here.
For a short post the lower `body` figure does not apply.

<!-- limits: written by `npm run schema` from schema/content.ts. Do not edit by hand. -->
- `body`: 600 to 1,300 characters; never over 3,000 characters.
- `hashtags`: 3 to 5 items.
- `headline`: 3 to 9 words; never over 400 characters.
<!-- /limits -->

## Greeting limits

For a greeting only.

<!-- greeting-limits: written by `npm run schema` from schema/greeting.ts. Do not edit by hand. -->
- `eyebrow`: at most 3 words.
- `headline` and each of `headlineOptions`: 1 to 6 words.
- `subtitle`: at most 160 characters.
- `signature`: at most 80 characters.
- `body`: at most 400 characters.
- `hashtags`: at most 5 items; none is fine.
<!-- /greeting-limits -->
