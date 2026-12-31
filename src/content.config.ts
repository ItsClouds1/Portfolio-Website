import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const itemList = z.array(z.string()).min(1);

const skills = defineCollection({
  loader: file('src/data/skills.yaml'),
  schema: z
    .object({
      order: z.number(),
      title: z.string(),
      countLabel: z.string(),
      items: itemList.optional(),
      categories: z.array(z.object({ name: z.string(), items: itemList })).min(1).optional(),
    })
    .refine((section) => Boolean(section.items) !== Boolean(section.categories), {
      message: 'A skills section needs either "items" or "categories", not both',
    }),
});

export const collections = { skills };
