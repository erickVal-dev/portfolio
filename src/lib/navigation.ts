/**
 * Sections the site navigation links to. Each `id` is the anchor of the
 * element that renders the section, so pages and navigation share one source.
 */
export type SiteSection = {
  id: string;
  label: string;
  /** "home": a section of the home page. "every-page": rendered by the layout. */
  scope: "home" | "every-page";
};

export const siteSections = {
  work: { id: "work", label: "Projects", scope: "home" },
  ai: { id: "ai", label: "AI", scope: "home" },
  experience: { id: "experience", label: "Experience", scope: "home" },
  contact: { id: "contact", label: "Contact", scope: "every-page" },
} as const satisfies Record<string, SiteSection>;

export const siteNavigation: readonly SiteSection[] =
  Object.values(siteSections);

/** Case studies live under this path; the navigation counts them as Projects. */
export const projectsPath = "/projects";

export function getSectionHref(section: SiteSection): string {
  return section.scope === "home" ? `/#${section.id}` : `#${section.id}`;
}
