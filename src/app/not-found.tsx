import type { Metadata } from "next";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getSectionHref, siteSections } from "@/lib/navigation";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="page-wrap pt-32 pb-24 lg:pt-44 lg:pb-32">
      <SectionHeading
        level="h1"
        headingId="not-found-heading"
        intro={{
          label: "404",
          title: "This page doesn’t exist.",
          description:
            "The link may be out of date, or the address may have a typo.",
        }}
      />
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
    </div>
  );
}
