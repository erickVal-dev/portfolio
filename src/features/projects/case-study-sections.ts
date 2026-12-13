import type { CaseStudySection } from "./types";

/** The five parts of a case study that tells one story, in order. */
const standardParts = [
  { key: "problem", label: "Problem & framing" },
  { key: "discovery", label: "Discovery" },
  { key: "scope", label: "Scope & trade-offs" },
  { key: "results", label: "Results & next steps" },
  { key: "lessons", label: "What I’d do differently" },
] as const;

type StandardPartKey = (typeof standardParts)[number]["key"];

type StandardPart = Pick<CaseStudySection, "title" | "blocks">;

/**
 * Sections for a case study that follows the five standard parts. Every part
 * is required, so a case study that skips one fails the type check.
 */
export function standardCaseStudySections(
  parts: Readonly<Record<StandardPartKey, StandardPart>>,
): CaseStudySection[] {
  return standardParts.map(({ key, label }) => ({
    key,
    label,
    ...parts[key],
  }));
}

/**
 * Anchor of a case-study section. Ids include the slug because Next.js keeps
 * recently visited pages in the document (hidden), so two case studies can be
 * in the DOM at once.
 */
export function getCaseStudySectionId(slug: string, key: string): string {
  return `${slug}-${key}`;
}
