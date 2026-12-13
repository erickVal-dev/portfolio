import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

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

type ProjectParams = PageProps<"/projects/[slug]">["params"];

/**
 * The whole page depends on the slug, so it renders inside Suspense: links
 * share one prefetched shell, and links with prefetch={true} also load the
 * prerendered case study before the click. Unknown slugs still render the
 * not-found page (status 200 with noindex, since streaming has started).
 */
export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ProjectCaseStudy params={params} />
    </Suspense>
  );
}

async function ProjectCaseStudy({ params }: { params: ProjectParams }) {
  const project = findProject(projects, (await params).slug);
  if (!project) notFound();

  return (
    <CaseStudy
      project={project}
      nextProject={getNextProject(projects, project)}
    />
  );
}
