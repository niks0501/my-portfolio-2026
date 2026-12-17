import { getCollection } from 'astro:content';

export async function getProjects() {
  const entries = await getCollection('projects');
  return entries
    .map(({ id, data }) => ({ slug: id, ...data }))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}
