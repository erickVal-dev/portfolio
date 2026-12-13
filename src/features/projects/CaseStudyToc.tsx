"use client";

import { useActiveSection } from "@/lib/use-active-section";

import { caseStudySections } from "./case-study-sections";

const sectionIds = caseStudySections.map((section) => section.key);

/** Sticky table of contents for wide screens, marking the part being read. */
export function CaseStudyToc() {
  const activeId = useActiveSection(sectionIds) ?? sectionIds[0];

  return (
    <nav
      aria-label="On this page"
      className="sticky top-25 hidden gap-1 self-start text-ui lg:grid"
    >
      {caseStudySections.map(({ key, label }) => (
        <a
          key={key}
          href={`#${key}`}
          aria-current={key === activeId ? "true" : undefined}
          className="border-l-2 border-line py-2 pl-3.5 text-muted hover:text-foreground aria-[current=true]:border-accent aria-[current=true]:font-semibold aria-[current=true]:text-foreground"
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
