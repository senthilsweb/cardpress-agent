# Rubric: article

<!-- Add a criterion here for every line of the skill's house-style.md that a reader can check: the grader
     sees only this rubric, the sources and the saved record. A starter rubric. Tune it to your own voice: each line is graded on its
     own, so keep every criterion something a reader can check. -->

Grade the record in `/mnt/session/outputs/article.json` against every source given
in the session (text blocks and PDF files) and the person's own messages. If
there is no source, the person's messages are all there is. Every criterion
must hold.

1. **Stored.** The file exists, parses as JSON, has `kind` equal to
   `article`, and a non-empty `body`, `title` and `headline`.
2. **Length.** Count the words in all sources and the person's messages. If
   that is 750 or more, `body` has the number of words under Limits. If it is
   less, `body` is at least four fifths of that count (and never under 250) and
   no longer than the upper figure. A length the person asked for replaces
   this. Never over 20,000 characters.
<!-- style -->
3. **Opening.** The first paragraph says what the article is about and why it
   matters to the reader.
<!-- /style -->
<!-- style -->
4. **Structure.** Two to six sections, each under a `## ` heading, not
   counting a `## Related reading` list at the end. Each
   heading tells the reader something specific; none is a bare label such as
   "Introduction", "Background" or "Conclusion".
<!-- /style -->
5. **Grounded.** Every fact, number, name and quote appears in a source or
   in the person's own messages. Numbers match the source
   exactly.
6. **Plain text.** Only `## ` headings and `- ` list items. No bold, italics,
   tables, other heading levels or link syntax.
<!-- style -->
7. **Voice.** First person. No emojis. None of these: "game-changer",
   "revolutionize", "unlock", "in today's fast-paced world", "let's dive in".
<!-- /style -->
<!-- style -->
8. **Ending.** The last section before any "Related reading" tells the reader
   what to do or take away and does not restate the earlier sections. A link or
   command and a one-line sign-off may close it.
<!-- /style -->
9. **Titles.** `title` and `headline` each have the number of words under
   Limits, and neither ends with a full stop.
10. **Summary.** `summary` is one sentence, within the length under Limits,
    saying what the reader will learn.
11. **Alt text.** `altText` is one sentence describing the card image.
12. **No hashtags.** `hashtags` is absent or empty.
13. **Asked for.** Anything the person specifically asked for is done.
<!-- style -->
14. **Plain English.** Everyday words and no superlatives ("best",
    "revolutionary", "blazing"). A technical term a general reader may not know
    is explained where it first appears.
<!-- /style -->
<!-- style -->
15. **Fair to earlier work.** Nothing speaks badly of the author's earlier work
    or of tools used before.
<!-- /style -->
<!-- style -->
16. **No meta sections.** No "What's next" section and nothing labelled as an
    honest aside.
<!-- /style -->
17. **No secrets.** No key, token or password appears in any field.
18. **Options.** Every entry in `titleOptions` or `headlineOptions`, when the record has them, meets the
    Limits of the field it could replace and says nothing the sources do not
    support. Without them this criterion holds.

## Limits

Used by the criteria above. A length the person asked for replaces the one here.

<!-- limits: written by `npm run schema` from schema/content.ts. Do not edit by hand. -->
- `title`: 4 to 18 words; never over 200 characters.
- `body`: 600 to 1,500 words; never over 100,000 characters.
- `summary`: at most 160 characters; never over 300 characters.
- `headline`: 3 to 9 words; never over 400 characters.
<!-- /limits -->
