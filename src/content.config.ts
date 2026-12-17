import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const screen = z.object({ src: z.string(), caption: z.string() });

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    year: z.string(),
    role: z.string(),
    stack: z.array(z.string()).min(1),
    githubUrl: z.url(),
    summary: z.string(),
    question: z.string(),
    decision: z.string(),
    gallery: z.tuple([screen]).rest(screen),
  }),
});

export const collections = { projects };
