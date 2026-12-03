import { z } from "astro/zod";

export type ComparisonCell = string | { text: string; href: string };

export function comparisonSchema<T extends z.ZodType>(image: T) {
  const text = z.string().trim().min(1);
  const cell = z.union([
    text,
    z.object({
      text,
      href: z.union([
        z.string().url().startsWith("https://"),
        z.string().regex(/^\/(?!\/)/),
      ]),
    }),
  ]);

  return z.object({
    title: text,
    description: text,
    competitor: z.object({
      name: text,
      url: z.string().url().startsWith("https://"),
    }),
    densityImage: image,
    densityImageAlt: text,
    competitorImage: image,
    competitorImageAlt: text,
    rows: z
      .array(z.object({ label: text, density: cell, competitor: cell }))
      .min(1),
    draft: z.boolean().default(false),
  });
}

export function comparisonPaths<
  T extends { id: string; data: { draft: boolean } },
>(entries: T[]) {
  return entries
    .filter((entry) => !entry.data.draft)
    .map((entry) => ({ params: { slug: entry.id }, props: { entry } }));
}
