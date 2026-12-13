import { Section } from "@/components/ui/Section";

import type { ExperienceContent } from "./types";

type ExperienceTimelineProps = {
  id: string;
  content: ExperienceContent;
};

/**
 * Roles and education in the order the content lists them, with
 * customer-facing roles marked. Each entry starts with its role heading; the
 * dates are placed first visually, in the rail column.
 */
export function ExperienceTimeline({ id, content }: ExperienceTimelineProps) {
  return (
    <Section id={id} intro={content.intro}>
      <ol className="page-wrap border-t border-line">
        {content.entries.map((entry) => (
          <li
            key={`${entry.organization} ${entry.period}`}
            className="grid reveal gap-1.5 border-b border-line py-6.5 lg:grid-cols-[var(--spacing-rail)_34%_1fr] lg:items-baseline lg:gap-0"
          >
            <div className="lg:pl-8">
              <h3 className="font-display text-xl leading-tight font-bold tracking-display">
                {entry.role}
              </h3>
              <p className="text-ui text-muted">{entry.organization}</p>
            </div>
            <div className="order-first">
              <p className="text-ui text-muted tabular-nums">{entry.period}</p>
              {entry.customerFacing && (
                <p className="mt-1 eyebrow text-accent">Customer-facing</p>
              )}
            </div>
            <p className="max-w-[40em] text-muted lg:pl-8">{entry.summary}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
