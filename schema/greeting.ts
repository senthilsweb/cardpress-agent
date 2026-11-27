// A seasonal greeting, described once: what the greetings writer saves as its record. It is saved to CardPress as an
// ordinary post, so it adds nothing to the content CardPress keeps (content.ts). The JSON Schema beside the greeting
// skill and the limit lines are generated from this file (`npm run schema`).

import { z } from "zod";
import { Hashtag, words } from "./content.ts";

export const Occasion = z.enum(["thanksgiving", "diwali", "new_year", "chinese_new_year", "other"]);

export const GreetingRecord = z.strictObject({
  kind: z.literal("post"),
  occasion: Occasion,
  /** For "other": the occasion as the person names it. */
  occasionName: z.string().max(60).optional(),
  /** Who is wished well: customers, team, network. */
  audience: z.string().max(200).optional(),
  title: z.string().min(1).max(200),
  body: z.string().min(1).max(3000),
  altText: z.string().min(1).max(1000),
  hashtags: z.array(Hashtag).max(30),
  /** The small lead words on the card, such as "Happy". */
  eyebrow: z.string().max(200).optional(),
  /** The large words on the card: the occasion, or the whole wish. */
  headline: z.string().min(1).max(400),
  /** The message on the card. */
  subtitle: z.string().max(600).optional(),
  /** Who the wish is from, drawn by the greeting layout. Only a name the person or the brand notes gave. */
  signature: z.string().max(200).optional(),
  /** Other headlines to pick from. */
  headlineOptions: z.array(z.string().min(1).max(400)).min(2).max(5),
  /** For the person: anything to check. */
  note: z.string().max(500).optional(),
});

/** The writing standard: stricter than the model, and what the grader checks. */
export const GreetingLimits = {
  eyebrow: { maxWords: 3 },
  headline: { minWords: 1, maxWords: 6 },
  subtitle: { maxLength: 160 },
  body: { maxLength: 400 },
  hashtags: { maxItems: 5 },
  signature: { maxLength: 80 },
} as const;

const within = (text: string, max: number, min = 0) => words(text) >= min && words(text) <= max;

export const GreetingStandard = GreetingRecord.superRefine((g, c) => {
  const L = GreetingLimits;
  const fail = (path: string, message: string) => c.addIssue({ code: "custom", path: [path], message });
  if (g.occasion === "other" && !g.occasionName) fail("occasionName", "name the occasion");
  if (g.eyebrow && !within(g.eyebrow, L.eyebrow.maxWords)) fail("eyebrow", "too many words");
  for (const h of [g.headline, ...g.headlineOptions]) if (!within(h, L.headline.maxWords, L.headline.minWords)) fail("headline", "1 to 6 words");
  if ((g.subtitle?.length ?? 0) > L.subtitle.maxLength) fail("subtitle", "too long");
  if ((g.signature?.length ?? 0) > L.signature.maxLength) fail("signature", "too long");
  if (g.body.length > L.body.maxLength) fail("body", "too long");
  if (g.hashtags.length > L.hashtags.maxItems) fail("hashtags", "at most 5");
});

export type Occasion = z.infer<typeof Occasion>;
export type GreetingRecord = z.infer<typeof GreetingRecord>;

/** The standard as lines for the skill and the rubric. */
export const greetingLines = (): string[] => {
  const L = GreetingLimits;
  return [
    `- \`eyebrow\`: at most ${L.eyebrow.maxWords} words.`,
    `- \`headline\` and each of \`headlineOptions\`: ${L.headline.minWords} to ${L.headline.maxWords} words.`,
    `- \`subtitle\`: at most ${L.subtitle.maxLength} characters.`,
    `- \`signature\`: at most ${L.signature.maxLength} characters.`,
    `- \`body\`: at most ${L.body.maxLength} characters.`,
    `- \`hashtags\`: at most ${L.hashtags.maxItems} items; none is fine.`,
  ];
};
