import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const faq = z.array(z.object({ q: z.string(), a: z.string() })).default([]);

/* Articles: question-led, answer-first guides (the AEO hub). One Markdown file each in src/content/articles. */
const articles = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(), // H1 — phrase it as the question people ask
    description: z.string().max(160), // meta description
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    answer: z.string(), // 40–70 word direct answer shown in the answer box at the top (what AI assistants quote)
    tags: z.array(z.string()).default([]),
    workers: z.array(z.string()).default([]), // TEAM slugs to link at the foot
    faqs: faq,
    draft: z.boolean().default(false),
  }),
});

/* Comparison pages: Digiteam vs an alternative. src/content/compare/<slug>.md */
const compare = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/compare" }),
  schema: z.object({
    title: z.string(), // <title> and H1, e.g. "Digiteam vs hiring a virtual assistant"
    description: z.string().max(160),
    alternative: z.string(), // short name for table header, e.g. "Virtual assistant"
    date: z.coerce.date(),
    answer: z.string(), // 40–70 word verdict
    rows: z.array(z.object({ label: z.string(), digiteam: z.string(), other: z.string() })),
    faqs: faq,
  }),
});

export const collections = { articles, compare };
