import type { MetadataRoute } from "next";

import { profile } from "@content/profile";
import { projects } from "@content/projects";
import { getProjectHref } from "@/features/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...projects.map(({ slug }) => getProjectHref(slug))];
  return paths.map((path) => ({ url: new URL(path, profile.siteUrl).href }));
}
