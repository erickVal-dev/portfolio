import Link from "next/link";

import { DividerList } from "@/components/ui/DividerList";
import { Icon } from "@/components/ui/Icon";
import { joinClassNames } from "@/lib/class-names";
import { getSectionHref, siteSections } from "@/lib/navigation";

import { projectThemeBackgrounds } from "./project-theme";
import type { Project } from "./types";

type CaseStudyHeroProps = {
  project: Project;
  headingId: string;
};

/** The case study's coloured header: name, one-paragraph summary and key details. */
export function CaseStudyHero({ project, headingId }: CaseStudyHeroProps) {
  const { lede, details } = project.caseStudy;

  return (
    <header
      className={joinClassNames(
        "pt-24 pb-16 lg:pt-31 lg:pb-20",
        projectThemeBackgrounds[project.theme],
      )}
    >
      <div className="page-wrap">
        <Link
          href={getSectionHref(siteSections.work)}
          className="inline-flex items-center gap-2 text-ui text-muted hover:text-foreground"
        >
          <Icon name="arrow-left" className="size-4" />
          All projects
        </Link>
        <DividerList
          items={project.context}
          className="mt-9 font-mono text-label text-muted"
        />
        <h1
          id={headingId}
          className="mt-3.5 mb-5 font-display text-case font-bold tracking-display wrap-break-word"
        >
          {project.name}
        </h1>
        <p className="mb-9 max-w-[32em] text-xl">{lede}</p>
        <dl className="flex flex-wrap gap-x-9 gap-y-3.5">
          {details.map((detail) => (
            <div key={detail.label} className="flex flex-col gap-1">
              <dt className="font-mono text-label text-muted">
                {detail.label}
              </dt>
              <dd className="font-semibold">
                {detail.href ? (
                  <a
                    href={detail.href}
                    className="inline-flex items-center gap-1.5 text-accent hover:underline"
                  >
                    {detail.value}
                    <Icon name="arrow-up-right" className="size-4" />
                  </a>
                ) : (
                  detail.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  );
}
