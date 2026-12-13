"use client";

import { useMemo } from "react";

import { useActiveSection } from "@/lib/use-active-section";

import {
  caseStudySections,
  getCaseStudySectionId,
} from "./case-study-sections";

type CaseStudyTocProps = {
  slug: string;
};

/** Sticky table of contents for wide screens, marking the part being read. */
export function CaseStudyToc({ slug }: CaseStudyTocProps) {
  const sections = useMemo(
    () =>
      caseStudySections.map(({ key, label }) => ({
        id: getCaseStudySectionId(slug, key),
        label,
      })),
    [slug],
  );
  const sectionIds = useMemo(() => sections.map(({ id }) => id), [sections]);
  const activeId = useActiveSection(sectionIds);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-25 hidden gap-1 self-start text-ui lg:grid"
    >
      {sections.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={id === activeId ? "true" : undefined}
          className="border-l-2 border-line py-2 pl-3.5 text-muted hover:text-foreground aria-[current=true]:border-accent aria-[current=true]:font-semibold aria-[current=true]:text-foreground"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
