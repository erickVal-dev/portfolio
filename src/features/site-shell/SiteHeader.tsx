import Link from "next/link";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon } from "@/components/ui/Icon";
import type { ContactDetails } from "@/features/profile";
import { newTabLinkAttributes } from "@/lib/new-tab-link";

import { type ContactLink, getContactLinks } from "./contact-links";
import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

type SiteHeaderProps = {
  name: string;
  contact: ContactDetails;
};

/**
 * Floating pill header: name, section links, contact links and resume. Contact
 * links open in a new tab, so the site stays open behind them.
 */
export function SiteHeader({ name, contact }: SiteHeaderProps) {
  const links = getContactLinks(contact);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3.5 z-30">
      <div className="pointer-events-auto relative mx-auto grid h-14 w-[min(70rem,100%-2rem)] grid-cols-[1fr_auto] items-center gap-4 rounded-full border border-foreground/7 bg-surface/85 pr-2 pl-5 shadow-float backdrop-blur-md lg:h-15 lg:grid-cols-[1fr_auto_1fr] lg:pl-6">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-display whitespace-nowrap"
        >
          {name}
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-1 justify-self-end">
          <IconLink link={links.linkedin} />
          <IconLink link={links.email} />
          <ButtonLink
            href={links.resume.href}
            icon={links.resume.icon}
            newTab
            className="ml-1 max-lg:hidden"
          >
            Resume<span className="sr-only"> (PDF)</span>
          </ButtonLink>
          <MobileMenu resume={links.resume} />
        </div>
      </div>
    </header>
  );
}

function IconLink({ link }: { link: ContactLink }) {
  return (
    <a
      href={link.href}
      aria-label={link.label}
      {...newTabLinkAttributes}
      className="grid size-10 place-items-center rounded-full hover:bg-foreground/8"
    >
      <Icon name={link.icon} />
    </a>
  );
}
