import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '{fr,en}/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date(),
    topic: z.string().min(1),
    translationKey: z.string().min(1),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
