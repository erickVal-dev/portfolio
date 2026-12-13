import { Icon } from "@/components/ui/Icon";
import type { ContactLinks } from "@/features/profile";
import { siteSections } from "@/lib/navigation";

type SiteFooterProps = {
  name: string;
  location: string;
  contact: ContactLinks;
};

const headingId = "contact-heading";

/** Dark contact footer, on every page. It is the "Contact" section. */
export function SiteFooter({ name, location, contact }: SiteFooterProps) {
  return (
    <footer
      id={siteSections.contact.id}
      aria-labelledby={headingId}
      className="bg-dark pt-20 pb-10 text-on-dark lg:pt-28"
    >
      <div className="page-wrap">
        <p className="font-mono text-label text-on-dark/65">
          {siteSections.contact.label}
        </p>
        <h2
          id={headingId}
          className="mt-4 mb-7 font-display text-contact font-bold tracking-display"
        >
          Let’s talk.
        </h2>
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex items-center gap-3 font-display text-email tracking-display wrap-anywhere text-accent-on-dark underline-offset-[6px] hover:underline"
        >
          {contact.email}
          <Icon name="arrow-up-right" className="size-[0.8em]" />
        </a>
        <ul className="mt-10 mb-20 flex flex-wrap gap-7 lg:mb-24">
          <li>
            <a
              href={contact.linkedinUrl}
              className="inline-flex items-center gap-2 hover:underline"
            >
              <Icon name="linkedin" />
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href={contact.resumeHref}
              className="inline-flex items-center gap-2 hover:underline"
            >
              <Icon name="file" />
              Résumé (PDF)
            </a>
          </li>
        </ul>
        <div className="flex justify-between gap-4 border-t border-on-dark/15 pt-7 text-sm text-on-dark/60 max-sm:flex-col">
          <p>
            {name} · {location}
          </p>
          {/* "#top" scrolls to the top of the document without a target element. */}
          <a href="#top" className="hover:text-on-dark">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
