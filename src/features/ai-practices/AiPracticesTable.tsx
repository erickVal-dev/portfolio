import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

import type { AiPracticesContent } from "./types";

type AiPracticesTableProps = {
  id: string;
  content: AiPracticesContent;
};

/**
 * Practices grouped by "what worked" and "what I watch for": a table on wide
 * screens, stacked rows on narrow ones.
 */
export function AiPracticesTable({ id, content }: AiPracticesTableProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId} className="py-20 lg:py-28">
      <div className="page-wrap">
        <SectionHeading
          intro={content.intro}
          headingId={headingId}
          className="mb-8 lg:mb-12"
        />
        <table className="w-full border-collapse reveal max-lg:block">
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
              className="border-t-2 border-foreground max-lg:block"
            >
              {group.practices.map((practice, index) => (
                <tr
                  key={practice.title}
                  className="align-top not-first:border-t not-first:border-line max-lg:block max-lg:not-first:mt-3"
                >
                  {index === 0 && (
                    <th
                      scope="rowgroup"
                      rowSpan={group.practices.length}
                      className="py-7 pr-6 text-left font-normal max-lg:block max-lg:pt-5.5 max-lg:pb-0 lg:w-52"
                    >
                      <span className="inline-flex items-center gap-2 font-mono text-label text-muted">
                        <Icon name={group.icon} className="size-4" />
                        {group.label}
                      </span>
                    </th>
                  )}
                  <td className="py-7 pr-6 max-lg:block max-lg:pt-4.5 max-lg:pb-2 lg:w-[34%]">
                    <h3 className="flex items-start gap-3 font-display text-xl leading-tight font-bold tracking-display">
                      <Icon
                        name={practice.icon}
                        className="mt-0.5 text-accent"
                      />
                      {practice.title}
                    </h3>
                  </td>
                  <td className="py-7 text-muted max-lg:block max-lg:pt-0 max-lg:pb-5">
                    {practice.description}
                  </td>
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
    </section>
  );
}
