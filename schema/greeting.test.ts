import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { Post } from "./content.ts";
import { GreetingRecord, GreetingStandard } from "./greeting.ts";

const wish = {
  kind: "post" as const, occasion: "thanksgiving" as const, title: "Thanksgiving greeting",
  body: "Happy Thanksgiving.\nWith gratitude for our team and everyone we serve.", altText: "A greeting card with autumn leaves.",
  hashtags: ["Thanksgiving"], eyebrow: "Happy", headline: "Thanksgiving",
  subtitle: "With gratitude for our team and everyone we serve.", signature: "From all of us at TemplrPress",
  headlineOptions: ["With gratitude", "Thank you"],
};

test("a short greeting passes the model and the standard", () => {
  assert.equal(GreetingStandard.safeParse(wish).success, true, JSON.stringify(GreetingStandard.safeParse(wish).error));
});

test("the standard refuses a long or unnamed greeting the model accepts", () => {
  for (const bad of [
    { ...wish, body: "x".repeat(401) },
    { ...wish, headline: "A very long headline that goes on and on" },
    { ...wish, subtitle: "x".repeat(161) },
    { ...wish, occasion: "other" as const },
    { ...wish, hashtags: ["a", "b", "c", "d", "e", "f"] },
  ]) {
    assert.equal(GreetingRecord.safeParse(bad).success, true);
    assert.equal(GreetingStandard.safeParse(bad).success, false);
  }
});

test("what is saved to the studio is a valid post", () => {
  const saved = { kind: "post" as const, title: wish.title, body: wish.body, altText: wish.altText, hashtags: wish.hashtags };
  const card = { eyebrow: wish.eyebrow, headline: wish.headline, subtitle: wish.subtitle, signature: wish.signature };
  const r = Post.safeParse({ ...saved, unicodeStyles: false, attachment: "card", card, status: "draft", revision: 1, version: 1 });
  assert.equal(r.success, true, JSON.stringify(r.error));
});

test("the writer can read and save a draft, and nothing else", () => {
  const agent = readFileSync(new URL("../agents/greetings-writer.md", import.meta.url), "utf8");
  for (const tool of ["update_card_text", "publish_post", "create_draft", "save_memory"]) assert.ok(!agent.includes(`name: ${tool}`), tool);
  assert.ok(readFileSync(new URL("../agents/social-card-coordinator.md", import.meta.url), "utf8").includes("./greetings-writer.md"));
});
