import { Icon } from "@/components/ui/Icon";
import type { ContactDetails } from "@/features/profile";
import { siteSections } from "@/lib/navigation";
import { newTabLinkAttributes } from "@/lib/new-tab-link";

import { getContactLinks } from "./contact-links";

type SiteFooterProps = {
  name: string;
  location: string;
  contact: ContactDetails;
};

const headingId = "contact-heading";

/**
 * Dark contact footer, on every page. It is the "Contact" section. On the dark
 * background the accent (links and the focus ring) switches to its light variant.
 * Contact links open in a new tab.
 */
export function SiteFooter({ name, location, contact }: SiteFooterProps) {
  const links = getContactLinks(contact);

  return (
    <footer
      id={siteSections.contact.id}
      aria-labelledby={headingId}
      className="bg-dark pt-20 pb-10 text-on-dark [--color-accent:var(--color-accent-on-dark)] lg:pt-28"
    >
      <div className="page-wrap">
        <p className="eyebrow text-on-dark/65">{siteSections.contact.label}</p>
        <h2
          id={headingId}
          className="mt-4 mb-7 font-display text-contact font-bold tracking-display"
        >
          Let’s talk.
        </h2>
        <a
          href={links.email.href}
          {...newTabLinkAttributes}
          className="inline-flex items-center gap-3 font-display text-email tracking-display wrap-anywhere text-accent underline-offset-[6px] hover:underline"
        >
          {contact.email}
          <Icon name="arrow-up-right" className="size-[0.8em]" />
        </a>
        <ul className="mt-10 mb-20 flex flex-wrap gap-7 lg:mb-24">
          {[links.linkedin, links.resume].map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                {...newTabLinkAttributes}
                className="inline-flex items-center gap-2 hover:underline"
              >
                <Icon name={link.icon} />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex justify-between gap-4 border-t border-on-dark/15 pt-7 text-sm text-on-dark/60 max-sm:flex-col">
          <p>
            {name} · {location}
          </p>
          {/* #top is the <body>: this scrolls up and moves keyboard focus there too. */}
          <a href="#top" className="hover:text-on-dark">
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
