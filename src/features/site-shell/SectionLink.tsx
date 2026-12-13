"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

import {
  getSectionAnchor,
  getSectionHref,
  type SiteSection,
} from "@/lib/navigation";

type SectionLinkProps = Omit<ComponentProps<"a">, "href"> & {
  section: SiteSection;
};

/**
 * A link to a site section. On the page that renders the section it is a plain
 * anchor, which scrolls there and moves keyboard focus with it; from other
 * pages it navigates to the home page and its section.
 */
export function SectionLink({ section, ...linkProps }: SectionLinkProps) {
  const pathname = usePathname();
  const isOnThisPage = section.scope === "every-page" || pathname === "/";

  return isOnThisPage ? (
    <a href={getSectionAnchor(section)} {...linkProps} />
  ) : (
    <Link href={getSectionHref(section)} {...linkProps} />
  );
}
