import { SectionHeading } from "@/components/ui/SectionHeading";

import type { ExperienceContent } from "./types";

type ExperienceTimelineProps = {
  id: string;
  content: ExperienceContent;
};

/** Roles and education, newest first, with customer-facing roles marked. */
export function ExperienceTimeline({ id, content }: ExperienceTimelineProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="pb-20 lg:pb-28">
      <div className="page-wrap">
        <SectionHeading
          intro={content.intro}
          headingId={headingId}
          className="mb-8 lg:mb-12"
        />
        <ol className="reveal border-t border-line">
          {content.entries.map((entry) => (
            <li
              key={`${entry.organization} ${entry.period}`}
              className="grid gap-1.5 border-b border-line py-6.5 lg:grid-cols-[13.75rem_1fr_1.2fr] lg:gap-8"
            >
              <p className="text-ui text-muted tabular-nums">{entry.period}</p>
              <div>
                {entry.customerFacing && (
                  <p className="font-mono text-label text-accent">
                    Customer-facing
                  </p>
                )}
                <h3 className="mt-1 font-display text-xl font-bold tracking-display">
                  {entry.role}
                </h3>
                <p className="text-ui text-muted">{entry.organization}</p>
              </div>
              <p className="text-muted">{entry.summary}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
