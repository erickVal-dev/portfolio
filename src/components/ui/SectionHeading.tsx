import { joinClassNames } from "@/lib/class-names";

/** The written introduction of a page section. */
export type SectionIntro = {
  label: string;
  title: string;
  description: string;
};

type SectionHeadingProps = {
  intro: SectionIntro;
  /** Id of the heading, for the section's aria-labelledby. */
  headingId: string;
  className?: string;
};

/** A small label, a large full-width title and a description below it. */
export function SectionHeading({
  intro,
  headingId,
  className,
}: SectionHeadingProps) {
  return (
    <div className={joinClassNames("reveal", className)}>
      <p className="font-mono text-label text-muted">{intro.label}</p>
      <h2
        id={headingId}
        className="mt-3 font-display text-section font-bold tracking-display"
      >
        {intro.title}
      </h2>
      <p className="mt-4 max-w-[40em] text-lg text-muted">
        {intro.description}
      </p>
    </div>
  );
}
