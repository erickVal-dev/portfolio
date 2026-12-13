/**
 * The parts every case study covers, in order. The table of contents, the
 * section labels and the CaseStudy type all come from this list, so a case
 * study that skips a part fails the type check.
 */
export const caseStudySections = [
  { key: "problem", label: "Problem & framing" },
  { key: "discovery", label: "Discovery" },
  { key: "scope", label: "Scope & trade-offs" },
  { key: "results", label: "Results & next steps" },
  { key: "lessons", label: "What I’d do differently" },
] as const;

export type CaseStudySectionKey = (typeof caseStudySections)[number]["key"];

/**
 * Anchor of a part of a case study. Ids include the slug because Next.js keeps
 * recently visited pages in the document (hidden), so two case studies can be
 * in the DOM at once.
 */
export function getCaseStudySectionId(
  slug: string,
  key: CaseStudySectionKey,
): string {
  return `${slug}-${key}`;
}
