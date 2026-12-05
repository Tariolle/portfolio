import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const workCategories = ["research", "publications", "projects"] as const;

// One Markdown file per item in src/content/work/. The body is the description shown on the homepage.
const work = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/work" }),
  schema: z
    .object({
      title: z.string().min(1),
      // Ascending display order. Leave gaps (10, 20, ...) so new items slot in without renumbering.
      order: z.number().int(),
      // Displayed as-is: "MM.YYYY" or "YYYY".
      year: z.string().regex(/^(\d{2}\.)?\d{4}$/),
      categories: z.array(z.enum(workCategories)).min(1),
      // Labels and details are not displayed; they only feed the search box.
      labels: z.array(z.string()).default([]),
      context: z.string().min(1),
      details: z.array(z.string()).default([]),
      // The first link is the title link and the row arrow.
      links: z.array(z.object({ label: z.string().min(1), href: z.url() })).default([]),
      // GitHub "owner/name". The live star count replaces `stars` in the browser.
      repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/).optional(),
      stars: z.number().int().nonnegative().optional(),
    })
    .refine((item) => (item.repo === undefined) === (item.stars === undefined), {
      message: "`repo` and `stars` must be set together",
    }),
});

// src/content/about.md: the homepage introduction.
const about = defineCollection({
  loader: glob({ pattern: "about.md", base: "./src/content" }),
  schema: z.object({ heading: z.string().min(1) }),
});

export const collections = { work, about };
