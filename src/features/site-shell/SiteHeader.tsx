import Link from "next/link";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { Icon, type IconName } from "@/components/ui/Icon";
import type { ContactLinks } from "@/features/profile";

import { DesktopNav } from "./DesktopNav";
import { MobileMenu } from "./MobileMenu";

type SiteHeaderProps = {
  name: string;
  contact: ContactLinks;
};

/** Floating pill header: name, section links, contact links and résumé. */
export function SiteHeader({ name, contact }: SiteHeaderProps) {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-3.5 z-30">
      <div className="pointer-events-auto relative mx-auto grid h-14 w-[min(70rem,100%-2rem)] grid-cols-[1fr_auto] items-center gap-4 rounded-full border border-foreground/7 bg-surface/85 pr-2 pl-5 shadow-float backdrop-blur-md lg:h-15 lg:grid-cols-[1fr_auto_1fr] lg:pl-6">
        <Link
          href="/"
          className="font-display text-lg font-bold tracking-tight whitespace-nowrap"
        >
          {name}
        </Link>
        <DesktopNav />
        <div className="flex items-center gap-1 justify-self-end">
          <IconLink
            href={contact.linkedinUrl}
            label="LinkedIn"
            icon="linkedin"
          />
          <IconLink
            href={`mailto:${contact.email}`}
            label={`Email ${contact.email}`}
            icon="mail"
          />
          <ButtonLink
            href={contact.resumeHref}
            icon="file"
            className="ml-1 max-lg:hidden"
          >
            Résumé
          </ButtonLink>
          <MobileMenu resumeHref={contact.resumeHref} />
        </div>
      </div>
    </header>
  );
}

type IconLinkProps = {
  href: string;
  label: string;
  icon: IconName;
};

function IconLink({ href, label, icon }: IconLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className="grid size-10 place-items-center rounded-full hover:bg-foreground/8"
    >
      <Icon name={icon} />
    </a>
  );
}
