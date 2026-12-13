import {
  SectionHeading,
  type SectionIntro,
} from "@/components/ui/SectionHeading";

import { ProjectBand } from "./ProjectBand";
import type { Project } from "./types";

type SelectedWorkProps = {
  id: string;
  intro: SectionIntro;
  projects: readonly Project[];
};

/** The home page's projects: an introduction, then one band per project. */
export function SelectedWork({ id, intro, projects }: SelectedWorkProps) {
  const headingId = `${id}-heading`;

  return (
    <section id={id} aria-labelledby={headingId}>
      <SectionHeading
        intro={intro}
        headingId={headingId}
        className="page-wrap pt-20 pb-8 lg:pt-28 lg:pb-12"
      />
      {projects.map((project, index) => (
        <ProjectBand
          key={project.slug}
          project={project}
          mediaSide={index % 2 === 0 ? "start" : "end"}
        />
      ))}
    </section>
  );
}
