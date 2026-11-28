// What a writer is asked, and what it answers, for each kind of writing. The request is built by CardPress; the reply is
// the input of the writer's save tool. Both are strict: the required fields are listed and no others are allowed. The
// limits are the server's hard limits. The writing standard (lengths to aim for) stays with the grader.
//
// The six JSON Schemas, the copies beside the skills and CardPress's copy are generated from this file (`npm run schema`).

import { z } from "zod";
import { CardText, Hashtag, articleBody, metaOf, postBody } from "./content.ts";
import { GreetingLimits, GreetingRecord, Occasion } from "./greeting.ts";

export const WritingKind = z.enum(["post", "article", "greeting"]);
export type WritingKind = z.infer<typeof WritingKind>;

/* ------------------------------------------------------------------ the request */

const asked = {
  draftId: z.string().min(1),
  conversationId: z.string().min(1),
  /** The person's message, word for word. */
  ask: z.string().min(1).max(20000),
  /** True when the item has no writing yet. */
  firstDraft: z.boolean(),
  /** The titles of what there is to write from; the coordinator hands the material over. */
  sources: z.array(z.string().max(300)).max(50),
  audience: z.string().max(200).optional(),
  topic: z.string().max(100).optional(),
  /** What the person wants changed, from the item's review notes. */
  reviewNotes: z.string().max(2000).optional(),
};

export const PostRequest = z.strictObject({ kind: z.literal("post"), ...asked });
export const ArticleRequest = z.strictObject({ kind: z.literal("article"), ...asked });
export const GreetingRequest = z.strictObject({ kind: z.literal("greeting"), ...asked });

/* ------------------------------------------------------------------ the reply */

const saved = { draftId: z.string().min(1), revision: z.int() };
const text = (max: number) => z.string().min(1).max(max);
const headline = text(400);
const options = z.array(headline).max(5);
const note = text(500);
const topic = z.string().max(100);
/** The other words for the card, proposed with every piece: the coordinator draws those the layout shows. */
const cardWords = {
  eyebrow: z.string().max(200).optional(),
  subtitle: z.string().max(600).optional(),
  tag: z.string().max(100).optional(),
  eyebrowOptions: z.array(z.string().min(1).max(200)).max(5).optional(),
  subtitleOptions: z.array(z.string().min(1).max(600)).max(5).optional(),
};

export const PostResponse = z.strictObject({
  ...saved,
  title: text(200),
  body: z.string().min(1).max(3000),
  hashtags: z.array(Hashtag).max(30),
  altText: text(1000),
  headline,
  headlineOptions: options.optional(),
  ...cardWords,
  topic: topic.optional(),
  note,
});

export const ArticleResponse = z.strictObject({
  ...saved,
  title: text(200),
  titleOptions: z.array(text(200)).max(5).optional(),
  body: z.string().min(1).max(100_000),
  summary: text(300),
  altText: text(1000),
  headline,
  headlineOptions: options.optional(),
  ...cardWords,
  topic: topic.optional(),
  note,
});

export const GreetingResponse = z.strictObject({
  ...saved,
  occasion: Occasion,
  occasionName: GreetingRecord.shape.occasionName,
  title: text(200),
  body: z.string().min(1).max(3000),
  hashtags: z.array(Hashtag).max(30),
  altText: text(1000),
  eyebrow: z.string().max(200).optional(),
  headline,
  headlineOptions: z.array(headline).min(2).max(5),
  subtitle: z.string().max(600).optional(),
  signature: z.string().max(200).optional(),
  topic: topic.optional(),
  note,
});

export const Requests = { post: PostRequest, article: ArticleRequest, greeting: GreetingRequest } as const;
export const Responses = { post: PostResponse, article: ArticleResponse, greeting: GreetingResponse } as const;

/* ------------------------------------------------------------------ the limits in plain words */

const n = (v: number) => v.toLocaleString("en");

/** What a person writing a guide is told: the lengths the grader checks and the most that can be saved. */
export function plainLimits(): Record<WritingKind, string[]> {
  const std = (t: z.ZodType, k: "post" | "article") => metaOf(t).standard?.[k] ?? {};
  const post = std(postBody, "post"), article = std(articleBody, "article");
  const head = metaOf(CardText.shape.headline).standard!.post!;
  const g = GreetingLimits;
  return {
    post: [`Text: ${n(post.minLength!)} to ${n(post.maxLength!)} characters, never over 3,000`, "Hashtags: 3 to 5", `Card headline: ${head.minWords} to ${head.maxWords} words`],
    article: [`Text: ${n(article.minWords!)} to ${n(article.maxWords!)} words`, "Title: 4 to 18 words", "Summary: at most 160 characters", `Card headline: ${head.minWords} to ${head.maxWords} words`],
    greeting: [`Text: at most ${g.body.maxLength} characters`, `Hashtags: at most ${g.hashtags.maxItems}`, `Card headline: ${g.headline.minWords} to ${g.headline.maxWords} words`, `Line under it: at most ${g.subtitle.maxLength} characters`],
  };
}
