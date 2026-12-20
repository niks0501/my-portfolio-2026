import type { Project } from '../types/project';
import { getCollection } from 'astro:content';

export async function getProjects() {
  const entries = await getCollection('projects');
  return entries
    .map(({ id, data }) => ({ slug: id, ...data }))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function caseUrl(projects: Project[], name: string) {
  const project = projects.find((entry) => entry.title === name);
  if (!project) throw new Error(`Missing case for ${name}`);
  return `/projects/${project.slug}/`;
}
