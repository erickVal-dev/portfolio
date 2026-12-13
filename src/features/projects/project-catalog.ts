import { projectsPath } from "@/lib/navigation";

import type { Project } from "./types";

/**
 * Validates the project list once, when the content loads: slugs become URLs
 * and section keys become anchors, so both must be unique.
 */
export function defineProjects(
  projects: readonly Project[],
): readonly Project[] {
  const slug = findDuplicate(projects.map((project) => project.slug));
  if (slug) throw new Error(`Duplicate project slug "${slug}"`);
  for (const project of projects) {
    const key = findDuplicate(
      project.caseStudy.sections.map((section) => section.key),
    );
    if (key) {
      throw new Error(
        `Duplicate section "${key}" in project "${project.slug}"`,
      );
    }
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

function findDuplicate(values: readonly string[]): string | undefined {
  return values.find((value, index) => values.indexOf(value) !== index);
}
