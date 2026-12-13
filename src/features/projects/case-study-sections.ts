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
