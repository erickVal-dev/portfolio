import Link from "next/link";
import type { ReactNode } from "react";

import { joinClassNames } from "@/lib/class-names";
import { newTabLinkAttributes } from "@/lib/new-tab-link";

import { Icon, type IconName } from "./Icon";

const variantClassNames = {
  solid: "rounded-full bg-accent px-5 py-3 text-on-accent hover:brightness-110",
  underline:
    "border-b-2 border-accent px-1 py-3 text-foreground hover:text-accent",
} as const;

type ButtonLinkProps = {
  href: string;
  variant?: keyof typeof variantClassNames;
  icon?: IconName;
  /** For app routes: also prefetch the page's content, not just its shell. */
  prefetch?: boolean;
  /** Opens the link in a new tab. */
  newTab?: boolean;
  className?: string;
  children: ReactNode;
};

/**
 * A link styled as a button. App routes use next/link for client navigation
 * and prefetching; anchors, files and other sites use a plain anchor.
 */
export function ButtonLink({
  href,
  variant = "solid",
  icon,
  prefetch,
  newTab,
  className,
  children,
}: ButtonLinkProps) {
  const target = newTab ? newTabLinkAttributes : undefined;
  const classNames = joinClassNames(
    "inline-flex items-center gap-2 font-semibold text-ui transition",
    variantClassNames[variant],
    className,
  );
  const content = (
    <>
      {children}
      {icon && <Icon name={icon} className="size-4" />}
    </>
  );

  return isAppRoute(href) ? (
    <Link href={href} prefetch={prefetch} className={classNames} {...target}>
      {content}
    </Link>
  ) : (
    <a href={href} className={classNames} {...target}>
      {content}
    </a>
  );
}

/** A path on this site that is a page, not a file such as /resume.pdf#page=2. */
function isAppRoute(href: string): boolean {
  if (!href.startsWith("/") || href.startsWith("//")) return false;
  const { pathname } = new URL(href, "https://site.invalid");
  return !/\.[a-z0-9]+$/i.test(pathname);
}
