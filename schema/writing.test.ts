import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { SKILLS, outputs } from "./generate.ts";
import { Requests, Responses, WritingKind, plainLimits } from "./writing.ts";

const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const saved = { draftId: "d", revision: 1 };

test("every kind has a strict request and response beside its skill", () => {
  for (const kind of WritingKind.options) {
    for (const half of ["request", "response"]) {
      const name = `${kind}.${half}.schema.json`;
      const schema = JSON.parse(outputs()[name]);
      assert.equal(schema.additionalProperties, false, name);
      assert.ok(schema.required.includes("draftId"), name);
      assert.equal(read(`skills/${SKILLS[kind]}/${name}`), outputs()[name], name);
    }
    assert.ok(read(`skills/${SKILLS[kind]}/SKILL.md`).includes(`${kind}.response.schema.json`), kind);
    assert.ok(read(`agents/${kind === "greeting" ? "greetings" : kind}-writer.md`).includes(`save_${kind}`), kind);
  }
});

test("the record each skill shows fits its response", () => {
  for (const kind of ["post", "article"] as const) {
    const example = /```json\n([\s\S]*?)\n```/.exec(read(`skills/${SKILLS[kind]}/SKILL.md`))![1];
    const { kind: _, ...record } = JSON.parse(example);
    const got = Responses[kind].safeParse({ ...record, ...saved });
    assert.equal(got.success, true, `${kind}: ${got.error}`);
  }
});

test("a reply with something missing or extra is refused", () => {
  const post = { ...saved, title: "T", body: "B", hashtags: [], altText: "A", headline: "H", note: "N" };
  assert.equal(Responses.post.safeParse(post).success, true);
  assert.equal(Responses.post.safeParse({ ...post, campaign: "x" }).success, false);
  const { note: _, ...short } = post;
  assert.equal(Responses.post.safeParse(short).success, false);
  assert.equal(Responses.greeting.safeParse({ ...post, occasion: "diwali", headlineOptions: ["One"] }).success, false);
  assert.equal(Responses.greeting.safeParse({ ...post, occasion: "diwali", headlineOptions: ["One", "Two"] }).success, true);
});

test("a request says its kind and what was asked", () => {
  const ask = { kind: "post" as const, draftId: "d", conversationId: "c", ask: "Write it.", firstDraft: true, sources: [] };
  assert.equal(Requests.post.safeParse(ask).success, true);
  assert.equal(Requests.article.safeParse(ask).success, false);
  assert.equal(Requests.post.safeParse({ ...ask, ask: "" }).success, false);
  assert.equal(Requests.post.safeParse({ ...ask, body: "x" }).success, false);
});

test("the limits are said in plain words for each kind", () => {
  assert.match(plainLimits().post[0], /600 to 1,300 characters/);
  for (const kind of WritingKind.options) assert.ok(plainLimits()[kind].length >= 3, kind);
});
