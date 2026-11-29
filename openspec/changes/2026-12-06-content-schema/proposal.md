# Content schema

**Status:** built and released; agents applied with the content schema on 2026-11-26. Open items are in `tasks.md`.

This project will own the **typed models** of CardPress content, in Zod (`schema/content.ts`), revised 2026-11-25 at the owner's request for strongly typed models. `npm run schema` generates `schema/out/content.schema.json`, the tool inputs (`tools.schema.json`) and the rubric limit lines. Nothing there is edited by hand. `content.schema.draft.json` beside this file shows the shape of the generated schema. The studio's
`openspec/changes/2026-12-06-content-schema` holds the full proposal and field table, and
`2026-12-07-assistant-choices` the options the writers will offer.

## Changes here
- Add `package.json` (Zod 4 only) and `schema/content.ts`: `Post`, `Article` (a union on `kind`), `CardText`, the governing fields, the stricter `PostStandard` / `ArticleStandard`, and the tool inputs. Tests: no standard is looser than its model, and every field has a column.
- The build copies the generated schema beside each skill and fails when a copy is stale. The studio keeps its own copy of the generated files and the models.
- The agents still run no code (no shell, no network); the models are used at build time and by CardPress.
- Skills and rubrics take limits from it; they keep voice and structure.
- The card headline is `headline`, the item's title `title`.
- `build-manifest.sh` adds the schema (manifest version 6).
- Writers and coordinator gain `offer_choices`; writers offer 3 titles and 2 headlines with every first draft.
- New fields: audience, topic, campaign, review notes (the last two read only for agents).
