# Rubric: article

<!-- Add a criterion here for every line of the skill's house-style.md that a reader can check: the grader
     sees only this rubric, the sources and the saved record. A starter rubric. Tune it to your own voice: each line is graded on its
     own, so keep every criterion something a reader can check. -->

Grade the record in `/mnt/session/outputs/article.json` against every source given
in the session (text blocks, PDF files and pictures) and the person's own messages. If
there is no source, the person's messages are all there is. Score it as "How to score" says.

1. **Stored.** [must pass] The file exists, parses as JSON, has `kind` equal to
   `article`, and a non-empty `body`, `title` and `headline`.
2. **Length.** [10 points] Count the words in all sources and the person's messages. If
   that is 750 or more, `body` has the number of words under Limits. If it is
   less, `body` is at least four fifths of that count (and never under 250) and
   no longer than the upper figure. A length the person asked for replaces
   this. Never over 20,000 characters: that is the writing cap, and the higher
   figure under Limits is only the most the studio can save.
<!-- style -->
3. **Opening.** [8 points] The first paragraph says what the article is about and why it
   matters to the reader.
<!-- /style -->
<!-- style -->
4. **Structure.** [8 points] Two to six sections, each under a `## ` heading, not
   counting a `## Related reading` list at the end. Each
   heading tells the reader something specific; none is a bare label such as
   "Introduction", "Background" or "Conclusion".
<!-- /style -->
5. **Grounded.** [must pass] Every fact, number, name and quote appears in a source or
   in the person's own messages. Numbers match the source
   exactly.
6. **Plain text.** [6 points] Only `## ` headings and `- ` list items. No bold, italics,
   tables, other heading levels or link syntax.
<!-- style -->
7. **Voice.** [8 points] First person. No emojis. None of these: "game-changer",
   "revolutionize", "unlock", "in today's fast-paced world", "let's dive in".
<!-- /style -->
<!-- style -->
8. **Ending.** [6 points] The last section before any "Related reading" tells the reader
   what to do or take away and does not restate the earlier sections. A link or
   command and a one-line sign-off may close it.
<!-- /style -->
9. **Titles.** [8 points] `title` and `headline` each have the number of words under
   Limits, and neither ends with a full stop.
10. **Summary.** [5 points] `summary` is one sentence, within the length under Limits,
    saying what the reader will learn.
11. **Alt text.** [3 points] `altText` is one sentence describing the card image.
12. **No hashtags.** [2 points] `hashtags` is absent or empty.
13. **Asked for.** [18 points] Anything the person specifically asked for is done.
<!-- style -->
14. **Plain English.** [6 points] Everyday words and no superlatives ("best",
    "revolutionary", "blazing"). A technical term a general reader may not know
    is explained where it first appears.
<!-- /style -->
<!-- style -->
15. **Fair to earlier work.** [3 points] Nothing speaks badly of the author's earlier work
    or of tools used before.
<!-- /style -->
<!-- style -->
16. **No meta sections.** [3 points] No "What's next" section and nothing labelled as an
    honest aside.
<!-- /style -->
17. **No secrets.** [must pass] No key, token or password appears in any field.
18. **Options.** [6 points] Every entry in `titleOptions` or `headlineOptions`, when the record has them, meets the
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
3 | Opening | 8 | 6 | one short reason
</scorecard>

The third column is `must` or the points possible; the fourth is `pass` or `fail`, or the points given as a whole
number. Then say in a few plain sentences what to change, the most important first.

## Limits

Used by the criteria above. A length the person asked for replaces the one here.

<!-- limits: written by `npm run schema` from schema/content.ts. Do not edit by hand. -->
- `title`: 4 to 18 words; never over 200 characters.
- `body`: 600 to 1,500 words; never over 100,000 characters.
- `summary`: at most 160 characters; never over 300 characters.
- `headline`: 3 to 9 words; never over 400 characters.
<!-- /limits -->
