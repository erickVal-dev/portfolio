import Image from "next/image";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { DividerList } from "@/components/ui/DividerList";
import { getSectionAnchor, siteSections } from "@/lib/navigation";

import type { Profile } from "./types";

type HeroProps = {
  profile: Profile;
};

const headingId = "hero-heading";

/**
 * Photo, headline and introduction. On narrow screens the order is location,
 * photo, then headline; the name is left out there because the header shows it.
 * Nothing here fades in: it is on screen when the page loads.
 */
export function Hero({ profile }: HeroProps) {
  const { name, location, languages, headline, intro, photo } = profile;
  const metaClassName = "eyebrow text-muted";

  return (
    <section
      aria-labelledby={headingId}
      className="pt-26 pb-18 lg:pt-37 lg:pb-26"
    >
      <div className="page-wrap grid items-center lg:grid-cols-[21.25rem_1fr] lg:gap-18">
        <div className="mb-3.5 lg:hidden">
          <DividerList
            items={[location, languages]}
            align="center"
            className={metaClassName}
          />
        </div>
        <Image
          src={photo.image}
          alt={photo.alt}
          preload
          fetchPriority="high"
          placeholder="blur"
          sizes="(min-width: 64rem) 340px, 280px"
          className="mx-auto mb-7 aspect-4/5 w-full max-w-70 rounded-4xl object-cover lg:mb-0 lg:max-w-none"
        />
        <div>
          <div className="mb-4 max-lg:hidden">
            <DividerList
              items={[name, location, languages]}
              className={metaClassName}
            />
          </div>
          <h1
            id={headingId}
            className="font-display text-hero font-bold tracking-display"
          >
            {headline.lead}{" "}
            <span className="text-accent">{headline.emphasis}</span>
          </h1>
          <p className="mt-6 max-w-[34em] text-lede text-muted">{intro}</p>
          <ButtonLink
            href={getSectionAnchor(siteSections.work)}
            variant="underline"
            icon="arrow-down"
            className="mt-8"
          >
            See my work
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
