import {
  caseStudySections,
  getCaseStudySectionId,
} from "./case-study-sections";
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

/** A project's case study page: header, cover, key facts and the five parts. */
export function CaseStudy({ project, nextProject }: CaseStudyProps) {
  const { slug, caseStudy } = project;
  const headingId = `${slug}-case-study-heading`;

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
            <CaseStudyToc slug={slug} />
            <div className="max-w-175">
              {caseStudySections.map(({ key, label }) => {
                const section = caseStudy.sections[key];
                const sectionId = getCaseStudySectionId(slug, key);
                return (
                  <section
                    key={key}
                    id={sectionId}
                    aria-labelledby={`${sectionId}-heading`}
                    className="reveal pb-16 last:pb-0 lg:pb-18"
                  >
                    <p className="eyebrow text-muted">{label}</p>
                    <h2
                      id={`${sectionId}-heading`}
                      className="mt-2.5 mb-5 font-display text-case-section font-bold tracking-display"
                    >
                      {section.title}
                    </h2>
                    {section.blocks.map((block, index) => (
                      <CaseStudyBlock
                        key={index}
                        block={block}
                        theme={project.theme}
                      />
                    ))}
                  </section>
                );
              })}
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
