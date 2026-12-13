import { Section } from "@/components/ui/Section";
import type { SectionIntro } from "@/lib/section-intro";

import { ProjectBand } from "./ProjectBand";
import type { Project } from "./types";

type SelectedWorkProps = {
  id: string;
  intro: SectionIntro;
  projects: readonly Project[];
};

/** The home page's projects: an introduction, then one full-width band per project. */
export function SelectedWork({ id, intro, projects }: SelectedWorkProps) {
  return (
    <Section id={id} intro={intro}>
      {projects.map((project, index) => (
        <ProjectBand
          key={project.slug}
          project={project}
          mediaSide={index % 2 === 0 ? "start" : "end"}
        />
      ))}
    </Section>
  );
}
