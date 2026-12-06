import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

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
      context: z.string().min(1),
      // Not displayed: source notes for the description (dates, figures).
      details: z.array(z.string()).default([]),
      // The first link is the title link.
      // Full URLs for other sites, or a path on this site such as "/dash-vmc/".
      links: z.array(z.object({ label: z.string().min(1), href: z.union([z.url(), z.string().regex(/^\/(?!\/)/)]) })).default([]),
      // GitHub "owner/name". scripts/update-stars.mjs refreshes `stars` daily.
      repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/).optional(),
      stars: z.number().int().nonnegative().optional(),
      // The project's visual on the homepage card. Images go through astro:assets; videos live in public/media.
      visual: z
        .object({
          // Exactly one of: `image`, `video` (with `image` as its poster), `panels` or `diagram`.
          image: image().optional(),
          video: z.string().regex(/^\/media\/[\w.-]+\.mp4$/).optional(),
          // A titled grid of plots. Legend colors match the marks drawn in the images.
          panels: z
            .object({
              title: z.string().min(1),
              legend: z.array(z.object({ label: z.string().min(1), color: z.string().regex(/^#[\da-f]{6}$/i) })).default([]),
              items: z.array(z.object({ image: image(), label: z.string().min(1) })).min(1),
            })
            .optional(),
          // Drawn in HTML/SVG by a component; the registry in src/components/WorkVisual.astro maps names to components.
          diagram: z.enum(["rose-architecture", "ots-lock-in"]).optional(),
          // CSS aspect-ratio of the media frame, e.g. "16 / 9". Drawn visuals grow past it when their content needs more height.
          ratio: z.string().default("4 / 3"),
          // Plate behind the media: a white or off-white plate suits figures, ink suits footage and diagrams.
          plate: z.enum(["white", "paper", "ink"]).default("white"),
          alt: z.string().min(1),
          caption: z.string().min(1),
          credit: z.string().optional(),
        })
        .refine(
          (visual) => [visual.image ?? visual.video, visual.panels, visual.diagram].filter(Boolean).length === 1,
          { message: "a visual needs exactly one of `image`, `video`, `panels` or `diagram`" },
        )
        .refine((visual) => !visual.video || visual.image, { message: "a `video` needs an `image` poster" })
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
