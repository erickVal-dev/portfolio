"use client";

import { useMemo } from "react";

import { useActiveSection } from "@/lib/use-active-section";

type CaseStudyTocEntry = {
  /** Id of the section the entry links to. */
  id: string;
  label: string;
};

type CaseStudyTocProps = {
  entries: readonly CaseStudyTocEntry[];
};

/** Sticky table of contents for wide screens, marking the section being read. */
export function CaseStudyToc({ entries }: CaseStudyTocProps) {
  const sectionIds = useMemo(() => entries.map(({ id }) => id), [entries]);
  const activeId = useActiveSection(sectionIds);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-25 hidden gap-1 self-start text-ui lg:grid"
    >
      {entries.map(({ id, label }) => (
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
