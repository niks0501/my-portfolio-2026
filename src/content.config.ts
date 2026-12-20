import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const screen = z.object({
  src: z.string(),
  shortLabel: z.string(),
  caption: z.string(),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    year: z.string().optional(),
    relatedUrl: z.url().optional(),
    relatedLabel: z.string().optional(),
    role: z.string(),
    stack: z.array(z.string()).min(1),
    githubUrl: z.url(),
    summary: z.string(),
    question: z.string(),
    decision: z.string(),
    gallery: z.tuple([screen, screen, screen]),
  }),
});

export const collections = { projects };
