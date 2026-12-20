import type { CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>['data'] & { slug: string };
export type Gallery = Project['gallery'];
