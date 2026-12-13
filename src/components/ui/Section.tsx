import type { ReactNode } from "react";

import type { SectionIntro } from "@/lib/section-intro";

import { SectionHeading } from "./SectionHeading";

type SectionProps = {
  /** The section's anchor, also used to derive its heading id. */
  id: string;
  intro: SectionIntro;
  /** Sets its own width (page-wrap), so it can also run full-bleed. */
  children: ReactNode;
};

/**
 * A home page section: its introduction, then its content. Every section owns
 * the same space above it, so anchors land alike and sections can be reordered.
 */
export function Section({ id, intro, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="pt-20 lg:pt-28">
      <SectionHeading
        intro={intro}
        headingId={headingId}
        className="page-wrap mb-8 lg:mb-12"
      />
      {children}
    </section>
  );
}
