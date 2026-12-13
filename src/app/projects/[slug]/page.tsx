import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";

import { projects } from "@content/projects";
import {
  CaseStudy,
  findProject,
  getNextProject,
  getProjectHref,
} from "@/features/projects";
import { baseOpenGraph } from "@/app/site-metadata";

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(
  { params }: PageProps<"/projects/[slug]">,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const project = findProject(projects, (await params).slug);
  if (!project) return {};

  const href = getProjectHref(project.slug);
  // This openGraph replaces the layout's, so it carries the root preview image
  // over. A project-specific opengraph-image file would need this line removed.
  const { openGraph: parentOpenGraph } = await parent;
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: href },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      url: href,
      images: parentOpenGraph?.images,
    },
  };
}

/**
 * Every part of this page depends on the slug, so there is no shared shell to
 * show instantly: navigation waits for the prerendered page (links to it
 * prefetch it). Rendering it without a Suspense boundary keeps the case study
 * in the initial HTML. Unknown slugs are rendered on request and show the
 * not-found page with noindex, but with status 200: the layout has already
 * streamed by the time the slug is checked.
 */
export const instant = false;

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const project = findProject(projects, (await params).slug);
  if (!project) notFound();

  return (
    <CaseStudy
      project={project}
      nextProject={getNextProject(projects, project)}
    />
  );
}
