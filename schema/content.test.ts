import assert from "node:assert/strict";
import { test } from "node:test";
import { Article, ArticleStandard, CardText, Content, Post, PostStandard, ReportReplyInput, UpdateCardTextInput, UpdateDraftInput } from "./content.ts";
import { fields, outputs, stale } from "./generate.ts";

const record = { status: "draft" as const, revision: 1, version: 1 };
const post = { kind: "post" as const, title: "A name", body: "x".repeat(700), hashtags: ["Data", "Go", "Études"], altText: "A card.", unicodeStyles: false, attachment: "card" as const, card: {}, ...record };
const article = { kind: "article" as const, title: "Four words in title", body: "word ".repeat(700), summary: "One sentence.", slug: "four-words", altText: "A card.", card: {}, ...record };

test("a post and an article within the standard pass both models", () => {
  for (const [model, standard, value] of [[Post, PostStandard, post], [Article, ArticleStandard, article]] as const) {
    assert.equal(model.safeParse(value).success, true, JSON.stringify(model.safeParse(value).error));
    assert.equal(standard.safeParse(value).success, true, JSON.stringify(standard.safeParse(value).error));
    assert.equal(Content.safeParse(value).success, true);
  }
});

test("no standard is looser than its model", () => {
  for (const [name, { meta }] of fields()) {
    for (const [kind, s] of Object.entries(meta.standard ?? {})) {
      const j = JSON.parse(outputs()["content.schema.json"]).properties[name];
      const hard = meta.hardMaxLength?.[kind as "post"] ?? j.maxLength;
      if (s.maxLength !== undefined) assert.ok(s.maxLength <= hard, `${name} ${kind} maxLength`);
      if (s.minLength !== undefined) assert.ok(s.minLength <= hard, `${name} ${kind} minLength`);
      if (s.maxItems !== undefined) assert.ok(s.maxItems <= j.maxItems, `${name} ${kind} maxItems`);
    }
  }
  // and what a model refuses, its standard refuses too
  const long = [
    [Post, PostStandard, { ...post, body: "x".repeat(3001) }],
    [Post, PostStandard, { ...post, hashtags: Array.from({ length: 31 }, (_, i) => `t${i}`) }],
    [Article, ArticleStandard, { ...article, summary: "x".repeat(301) }],
    [Article, ArticleStandard, { ...article, card: { headline: "x".repeat(401) } }],
  ] as const;
  for (const [model, standard, value] of long) {
    assert.equal(model.safeParse(value).success, false);
    assert.equal(standard.safeParse(value).success, false);
  }
});

test("a standard is stricter than its model", () => {
  const short = { ...post, body: "Too short." };
  assert.equal(Post.safeParse(short).success, true);
  assert.equal(PostStandard.safeParse(short).success, false);
  const wordy = { ...article, title: "Two words" };
  assert.equal(Article.safeParse(wordy).success, true);
  assert.equal(ArticleStandard.safeParse(wordy).success, false);
});

test("every field says where it is kept and who writes it", () => {
  for (const [name, { meta }] of fields()) {
    assert.match(meta.column ?? "", /^(drafts|draft_versions)\./, name);
    assert.ok(["agent", "person", "system"].includes(meta.writer), name);
    assert.ok(meta.label && meta.kinds.length, name);
  }
});

test("an assistant's tools take no field only a person writes", () => {
  const mine = new Set([...fields()].filter(([, f]) => f.meta.writer !== "agent").map(([n]) => n));
  for (const name of Object.keys(UpdateDraftInput.shape)) {
    if (name !== "revision") assert.equal(mine.has(name), false, name);
  }
  assert.equal(UpdateDraftInput.safeParse({ draftId: "d", campaign: "x" }).success, false);
});

test("the card headline is `headline`, never `title`", () => {
  assert.equal(UpdateCardTextInput.safeParse({ draftId: "d", changes: { headline: "T" } }).success, true);
  assert.equal(UpdateCardTextInput.safeParse({ draftId: "d", changes: { title: "T" } }).success, false);
});

test("a reply is short and says how it ended", () => {
  const reply = { conversationId: "c", outcome: "done" as const, message: "Saved the post.", points: ["Opens with the number"] };
  assert.equal(ReportReplyInput.safeParse(reply).success, true);
  for (const long of [{ message: "x".repeat(241) }, { points: ["a", "b", "c", "d", "e"] }, { next: "x".repeat(121) }, { outcome: "finished" }]) {
    assert.equal(ReportReplyInput.safeParse({ ...reply, ...long }).success, false);
  }
  const asked = { ...reply, outcome: "needs_answer" as const, question: "Write the post as well?", answers: ["Yes", "No"] };
  assert.equal(ReportReplyInput.safeParse(asked).success, true);
  for (const answers of [[], [""], ["x".repeat(41)], ["a", "b", "c", "d", "e"]]) {
    assert.equal(ReportReplyInput.safeParse({ ...asked, answers }).success, false);
  }
});

test("every generated file and block is current", () => {
  assert.deepEqual(stale(), [], "run npm run schema");
});
