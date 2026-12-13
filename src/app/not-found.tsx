import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { getSectionHref, siteSections } from "@/lib/navigation";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section
      aria-labelledby="not-found-heading"
      className="page-wrap pt-32 pb-24 lg:pt-44 lg:pb-32"
    >
      <p className="font-mono text-label text-muted">404</p>
      <h1
        id="not-found-heading"
        className="mt-3 font-display text-section font-bold tracking-display"
      >
        This page doesn’t exist.
      </h1>
      <p className="mt-4 max-w-[34em] text-lede text-muted">
        The link may be out of date, or the address may have a typo.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
        <ButtonLink href="/" icon="arrow-right">
          Go to the home page
        </ButtonLink>
        <ButtonLink
          href={getSectionHref(siteSections.work)}
          variant="underline"
        >
          See my projects
        </ButtonLink>
      </div>
    </section>
  );
}
