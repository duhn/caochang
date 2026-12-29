import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string().max(80),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    summary: z.string().max(200),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
