import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";

import type { AiPracticesContent } from "./types";

type AiPracticesProps = {
  id: string;
  content: AiPracticesContent;
};

/**
 * Practices grouped by "what worked" and "what I watch for": a table on wide
 * screens, stacked rows on narrow ones. Burgundy lines run only between cells,
 * and every cell is centred. Its columns are the ones the experience timeline
 * uses (the rail, title column and gutter tokens).
 */
export function AiPractices({ id, content }: AiPracticesProps) {
  return (
    <Section id={id} intro={content.intro}>
      <div className="page-wrap">
        <table className="w-full border-collapse text-center max-lg:block">
          <colgroup>
            <col className="w-rail" />
            <col className="w-title-column" />
            <col />
          </colgroup>
          <thead className="sr-only">
            <tr>
              <th scope="col">Group</th>
              <th scope="col">Practice</th>
              <th scope="col">In practice</th>
            </tr>
          </thead>
          {content.groups.map((group) => (
            <tbody
              key={group.label}
              className="reveal border-accent not-first-of-type:border-t max-lg:block"
            >
              {group.practices.map((practice, index) => (
                <tr
                  key={practice.title}
                  className="border-accent not-first:border-t max-lg:block"
                >
                  {index === 0 && (
                    <th
                      scope="rowgroup"
                      rowSpan={group.practices.length}
                      className="py-7 font-normal max-lg:block max-lg:pt-5.5 max-lg:pb-0 lg:px-gutter"
                    >
                      <span className="inline-flex items-center gap-2 eyebrow text-muted">
                        <Icon name={group.icon} className="size-4" />
                        {group.label}
                      </span>
                    </th>
                  )}
                  <td className="border-accent py-7 max-lg:block max-lg:pt-4.5 max-lg:pb-2 lg:border-l lg:px-gutter">
                    <h3 className="font-display text-xl leading-tight font-bold tracking-display text-balance">
                      {/* Inline, so a wrapped title stays centred with it. */}
                      <Icon
                        name={practice.icon}
                        className="mr-2 inline align-[-0.15em] text-accent"
                      />
                      {practice.title}
                    </h3>
                  </td>
                  <td className="max-w-[40em] border-accent py-7 text-muted max-lg:block max-lg:pt-0 max-lg:pb-5 lg:border-l lg:px-gutter">
                    {practice.description}
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </Section>
  );
}
