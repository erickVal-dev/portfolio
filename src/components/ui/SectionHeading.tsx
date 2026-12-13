import { joinClassNames } from "@/lib/class-names";
import type { SectionIntro } from "@/lib/section-intro";

type SectionHeadingProps = {
  intro: SectionIntro;
  /** Id of the heading, when a landmark names itself after it (aria-labelledby). */
  headingId?: string;
  /** h2 inside a page; h1 when the intro is the page's own heading. */
  level?: "h1" | "h2";
  className?: string;
};

/** A small label, a large title and a description below it. */
export function SectionHeading({
  intro,
  headingId,
  level: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={joinClassNames("reveal", className)}>
      <p className="eyebrow text-muted">{intro.label}</p>
      <Heading
        id={headingId}
        className="mt-3 font-display text-section font-bold tracking-display"
      >
        {intro.title}
      </Heading>
      <p className="mt-4 max-w-[40em] text-lede text-muted">
        {intro.description}
      </p>
    </div>
  );
}
