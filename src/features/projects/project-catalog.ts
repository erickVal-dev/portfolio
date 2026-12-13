import { projectsPath } from "@/lib/navigation";

import type { Project } from "./types";

/** Validates the project list once, when the content loads: slugs become URLs. */
export function defineProjects(
  projects: readonly Project[],
): readonly Project[] {
  const slugs = new Set<string>();
  for (const { slug } of projects) {
    if (slugs.has(slug)) throw new Error(`Duplicate project slug "${slug}"`);
    slugs.add(slug);
  }
  return projects;
}

export function getProjectHref(slug: string): string {
  return `${projectsPath}/${slug}`;
}

export function findProject(
  projects: readonly Project[],
  slug: string,
): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** The project after `current`, wrapping to the first; none if it's the only one. */
export function getNextProject(
  projects: readonly Project[],
  current: Project,
): Project | undefined {
  const index = projects.indexOf(current);
  if (index === -1 || projects.length < 2) return undefined;
  return projects[(index + 1) % projects.length];
}
