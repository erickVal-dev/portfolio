import { ButtonLink } from "@/components/ui/ButtonLink";
import { DividerList } from "@/components/ui/DividerList";
import { joinClassNames } from "@/lib/class-names";

import { MediaFrame } from "./MediaFrame";
import { getProjectHref } from "./project-catalog";
import { projectThemeBackgrounds } from "./project-theme";
import type { Project } from "./types";

type ProjectBandProps = {
  project: Project;
  /** Bands alternate which side the image is on, on wide screens. */
  mediaSide: "start" | "end";
};

/** The image always gets the wider column. */
const layoutBySide = {
  start: { grid: "lg:grid-cols-[1.1fr_0.9fr]", media: undefined },
  end: { grid: "lg:grid-cols-[0.9fr_1.1fr]", media: "lg:order-last" },
} as const;

/** A full-width coloured band presenting one project on the home page. */
export function ProjectBand({ project, mediaSide }: ProjectBandProps) {
  const headingId = `project-${project.slug}-heading`;
  const layout = layoutBySide[mediaSide];

  return (
    <article
      aria-labelledby={headingId}
      className={joinClassNames(
        "py-16 lg:py-22",
        projectThemeBackgrounds[project.theme],
      )}
    >
      <div
        className={joinClassNames(
          "page-wrap grid reveal items-center gap-7 lg:gap-16",
          layout.grid,
        )}
      >
        <MediaFrame
          media={project.cover}
          theme={project.theme}
          sizes="(min-width: 78rem) 605px, (min-width: 64rem) calc(55vw - 5rem), calc(100vw - 4.25rem)"
          className={layout.media}
        />
        <div>
          <DividerList items={project.context} className="eyebrow text-muted" />
          <h3
            id={headingId}
            className="mt-3 mb-4.5 font-display text-project font-bold tracking-display"
          >
            {project.name}
          </h3>
          <p className="mb-5.5 max-w-[30em] text-lede">{project.summary}</p>
          <DividerList
            items={project.tags}
            className="mb-7.5 text-ui font-semibold text-accent"
          />
          <ButtonLink
            href={getProjectHref(project.slug)}
            icon="arrow-right"
            prefetch
          >
            Read the case study
            <span className="sr-only">: {project.name}</span>
          </ButtonLink>
        </div>
      </div>
    </article>
  );
}
