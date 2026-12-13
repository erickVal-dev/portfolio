import { Icon } from "@/components/ui/Icon";
import { joinClassNames } from "@/lib/class-names";

import { MediaFrame } from "./MediaFrame";
import type { ContentBlock, Phase, ProjectTheme } from "./types";

type CaseStudyBlockProps = {
  block: ContentBlock;
  /** Colours phone stages in figures. */
  theme: ProjectTheme;
};

/**
 * Renders one block of case-study content. The switch is exhaustive: a new
 * kind of block fails the type check until it is rendered here.
 */
export function CaseStudyBlock({ block, theme }: CaseStudyBlockProps) {
  switch (block.kind) {
    case "paragraph":
      return <p className="mb-4.5 text-lg">{block.text}</p>;
    case "subheading":
      return (
        <h3 className="mt-8 mb-2 font-display text-xl font-bold tracking-display">
          {block.text}
        </h3>
      );
    case "callout":
      return (
        <div className="my-7 flex gap-3.5 rounded-2xl bg-accent-soft px-5.5 py-5">
          <Icon name="compass" className="mt-0.5 text-accent" />
          <p>{block.text}</p>
        </div>
      );
    case "list":
      return (
        <ul className="my-5 grid gap-2 text-lg">
          {block.items.map((item) => (
            <li
              key={item}
              className="flex gap-3 before:mt-[0.65em] before:size-1.5 before:shrink-0 before:rounded-full before:bg-accent"
            >
              {item}
            </li>
          ))}
        </ul>
      );
    case "phases":
      return <PhaseList phases={block.phases} />;
    case "flow":
      return <FlowSteps steps={block.steps} caption={block.caption} />;
    case "figure":
      return (
        <figure className="my-7">
          <MediaFrame
            media={block.media}
            theme={theme}
            sizes="(min-width: 64rem) 700px, calc(100vw - 3rem)"
          />
          <figcaption className="mt-2.5 text-sm text-muted">
            {block.caption}
          </figcaption>
        </figure>
      );
    default:
      return assertNever(block);
  }
}

function PhaseList({ phases }: { phases: readonly Phase[] }) {
  return (
    // Lines run only between phases: a cross on two columns, rules on one.
    // Each phase is centred in its cell.
    <ol className="my-2 grid sm:grid-cols-2">
      {phases.map((phase) => {
        const isDelivered = phase.status === "delivered";
        return (
          <li
            key={phase.name}
            className="flex flex-col justify-center border-accent py-5 text-center not-first:border-t sm:px-6 sm:even:border-l sm:nth-[-n+2]:border-t-0"
          >
            <p
              className={joinClassNames(
                "eyebrow",
                isDelivered ? "text-accent" : "text-muted",
              )}
            >
              {phase.name} · {isDelivered ? "Delivered" : "Not started"}
            </p>
            <p className="mt-1.5 font-semibold">{phase.title}</p>
          </li>
        );
      })}
    </ol>
  );
}

function FlowSteps({
  steps,
  caption,
}: {
  steps: readonly string[];
  caption: string;
}) {
  return (
    <figure className="my-7">
      {/* Lines run only between steps: across on wide screens, down on narrow. */}
      <ol className="grid lg:auto-cols-fr lg:grid-flow-col">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex flex-col justify-center border-accent py-4 text-center text-ui not-first:border-t max-lg:first:pt-0 max-lg:last:pb-0 lg:px-4 lg:py-2 lg:not-first:border-t-0 lg:not-first:border-l"
          >
            {/* The list already numbers the steps for screen readers. */}
            <span aria-hidden="true" className="mb-1.5 eyebrow text-accent">
              {index + 1}
            </span>
            {step}
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm text-muted">{caption}</figcaption>
    </figure>
  );
}

function assertNever(value: never): never {
  throw new Error(`Unhandled content block: ${JSON.stringify(value)}`);
}
