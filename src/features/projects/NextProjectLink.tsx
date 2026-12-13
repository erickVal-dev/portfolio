import Link from "next/link";

import { Icon } from "@/components/ui/Icon";
import { joinClassNames } from "@/lib/class-names";

import { getProjectHref } from "./project-catalog";
import { projectThemeBackgrounds } from "./project-theme";
import type { Project } from "./types";

type NextProjectLinkProps = {
  project: Project;
};

/** A full-width band in the next project's colour, linking to its case study. */
export function NextProjectLink({ project }: NextProjectLinkProps) {
  return (
    <Link
      href={getProjectHref(project.slug)}
      className={joinClassNames(
        "group block py-14 lg:py-18",
        projectThemeBackgrounds[project.theme],
      )}
    >
      <span className="page-wrap block">
        <span className="block font-mono text-label text-muted">
          Next project
        </span>
        <span className="mt-2.5 flex items-center gap-4 font-display text-next font-bold tracking-display">
          {project.name}
          <Icon
            name="arrow-right"
            className="size-[0.6em] transition-transform group-hover:translate-x-2 motion-reduce:transition-none"
          />
        </span>
      </span>
    </Link>
  );
}
