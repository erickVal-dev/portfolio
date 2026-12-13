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

  // This openGraph object replaces the layout's, so keep its preview image.
  const { openGraph: parentOpenGraph } = await parent;

  const href = getProjectHref(project.slug);
  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: href },
    openGraph: {
      ...baseOpenGraph,
      type: "article",
      title: project.name,
      description: project.summary,
      url: href,
      images: parentOpenGraph?.images,
    },
  };
}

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
