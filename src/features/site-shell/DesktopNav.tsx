"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  getSectionHref,
  projectsPath,
  siteNavigation,
  siteSections,
} from "@/lib/navigation";
import { useActiveSection } from "@/lib/use-active-section";

const sectionIds = siteNavigation.map((section) => section.id);

/** Section links for wide screens. The section being read is highlighted. */
export function DesktopNav() {
  const pathname = usePathname();
  const visibleId = useActiveSection(sectionIds);
  // Case studies belong to Projects, unless the reader has reached the footer.
  const activeId =
    visibleId ??
    (pathname.startsWith(`${projectsPath}/`)
      ? siteSections.work.id
      : undefined);

  return (
    <nav
      aria-label="Main"
      className="hidden items-center justify-self-center lg:flex"
    >
      {siteNavigation.map((section) => (
        <Link
          key={section.id}
          href={getSectionHref(section)}
          aria-current={section.id === activeId ? "true" : undefined}
          data-label={section.label}
          // The hidden bold copy reserves the bold width, so links don't shift.
          className="inline-grid justify-items-center px-4.5 py-0.5 text-ui text-foreground/70 transition-colors not-first:border-l-[1.5px] not-first:border-muted/35 after:invisible after:h-0 after:overflow-hidden after:font-bold after:content-[attr(data-label)] hover:text-foreground aria-[current=true]:font-bold aria-[current=true]:text-accent"
        >
          {section.label}
        </Link>
      ))}
    </nav>
  );
}
