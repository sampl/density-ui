import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const docs = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/docs" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    // Component docs are displayed alphabetically, so they do not need an order.
    order: z.number().optional(),
    comingSoon: z.boolean().optional(),
    beta: z.boolean().optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: "**/*.mdx", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: z.string(),
      // Every post has a screenshot for its blog index card.
      image: image(),
      imageAlt: z.string(),
      publishedAt: z.coerce.date(),
      draft: z.boolean().default(false),
      author: z.object({
        name: z.string(),
        image: z.string(),
      }),
    }),
});

export const collections = { blog, docs };
