import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

export const workCategories = ["research", "publications", "projects"] as const;

// One Markdown file per item in src/content/work/. The body is the description shown on the homepage.
const work = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/work" }),
  schema: ({ image }) => z
    .object({
      title: z.string().min(1),
      // Ascending display order. Leave gaps (10, 20, ...) so new items slot in without renumbering.
      order: z.number().int(),
      // Displayed as-is: "MM.YYYY" or "YYYY".
      year: z.string().regex(/^(\d{2}\.)?\d{4}$/),
      categories: z.array(z.enum(workCategories)).min(1),
      // Labels show in the card header. Details are not displayed (the description already covers them).
      labels: z.array(z.string()).default([]),
      context: z.string().min(1),
      details: z.array(z.string()).default([]),
      // The first link is the title link.
      links: z.array(z.object({ label: z.string().min(1), href: z.url() })).default([]),
      // GitHub "owner/name". scripts/update-stars.mjs refreshes `stars` daily.
      repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/).optional(),
      stars: z.number().int().nonnegative().optional(),
      // The project's visual on the homepage card. Images go through astro:assets; videos live in public/media.
      visual: z
        .object({
          // One of: `image`, `panels` (a captioned grid of images), `video` (+ `image` as poster) or `diagram`.
          image: image().optional(),
          panels: z.array(z.object({ image: image(), label: z.string().min(1) })).optional(),
          video: z.string().regex(/^\/media\/[\w.-]+\.mp4$/).optional(),
          diagram: z.literal("rose-architecture").optional(),
          // CSS aspect-ratio of the media frame, e.g. "16 / 9".
          ratio: z.string().default("4 / 3"),
          // Plate behind the media: a white or off-white plate suits figures, ink suits footage and diagrams.
          plate: z.enum(["white", "paper", "ink"]).default("white"),
          alt: z.string().min(1),
          caption: z.string().min(1),
          credit: z.string().optional(),
        })
        .optional(),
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
