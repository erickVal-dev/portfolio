import { getCaseStudySectionId } from "./case-study-sections";
import { CaseStudyBlock } from "./CaseStudyBlock";
import { CaseStudyHero } from "./CaseStudyHero";
import { CaseStudyToc } from "./CaseStudyToc";
import { MediaFrame } from "./MediaFrame";
import { NextProjectLink } from "./NextProjectLink";
import type { Project, ProjectFact } from "./types";

type CaseStudyProps = {
  project: Project;
  nextProject?: Project;
};

/** A project's case study page: header, cover, key facts and its sections. */
export function CaseStudy({ project, nextProject }: CaseStudyProps) {
  const { slug, caseStudy } = project;
  const headingId = `${slug}-case-study-heading`;
  const sections = caseStudy.sections.map(
    ({ key, label, title, heading = "title", blocks }) => ({
      id: getCaseStudySectionId(slug, key),
      label,
      ...(heading === "label"
        ? { heading: label, kicker: title }
        : { heading: title, kicker: label }),
      blocks,
    }),
  );

  return (
    <>
      <article aria-labelledby={headingId}>
        <CaseStudyHero project={project} headingId={headingId} />
        <div className="page-wrap">
          <MediaFrame
            media={project.cover}
            theme={project.theme}
            sizes="(min-width: 75rem) 1200px, calc(100vw - 3rem)"
            preload
            className="-mt-8 lg:-mt-12"
          />
          <FactList facts={caseStudy.facts} />
          <div className="grid gap-6 pt-12 pb-20 lg:grid-cols-[var(--spacing-rail)_1fr] lg:gap-18 lg:pt-20 lg:pb-28">
            <CaseStudyToc
              entries={sections.map(({ id, label }) => ({ id, label }))}
            />
            <div className="max-w-175">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-heading`}
                  className="reveal pb-16 last:pb-0 lg:pb-18"
                >
                  <p className="eyebrow text-muted">{section.kicker}</p>
                  <h2
                    id={`${section.id}-heading`}
                    className="mt-2.5 mb-5 font-display text-case-section font-bold tracking-display"
                  >
                    {section.heading}
                  </h2>
                  {section.blocks.map((block, index) => (
                    <CaseStudyBlock
                      key={index}
                      block={block}
                      theme={project.theme}
                    />
                  ))}
                </section>
              ))}
            </div>
          </div>
        </div>
      </article>
      {nextProject && <NextProjectLink project={nextProject} />}
    </>
  );
}

/** Each fact reads value first: "~2 weeks", then "from the first call to a live site". */
function FactList({ facts }: { facts: readonly ProjectFact[] }) {
  return (
    <ul className="mt-12 grid reveal border-y border-line lg:mt-16 lg:grid-cols-3">
      {facts.map((fact) => (
        <li
          key={fact.label}
          className="py-6.5 not-first:border-t not-first:border-line lg:px-6 lg:not-first:border-t-0 lg:not-first:border-l lg:first:pl-0"
        >
          <p className="font-display text-stat font-bold tracking-display text-accent">
            {fact.value}
          </p>
          <p className="text-ui text-muted">{fact.label}</p>
        </li>
      ))}
    </ul>
  );
}
