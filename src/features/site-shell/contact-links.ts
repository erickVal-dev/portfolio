import type { IconName } from "@/components/ui/Icon";
import type { ContactDetails } from "@/features/profile";

export type ContactLink = {
  href: string;
  label: string;
  icon: IconName;
};

/** The header, menu and footer show these links in different ways; this is their one definition. */
export function getContactLinks(contact: ContactDetails) {
  return {
    linkedin: {
      href: contact.linkedinUrl,
      label: "LinkedIn",
      icon: "linkedin",
    },
    email: {
      href: `mailto:${contact.email}`,
      label: `Email ${contact.email}`,
      icon: "mail",
    },
    resume: { href: contact.resumeHref, label: "Resume (PDF)", icon: "file" },
  } as const satisfies Record<string, ContactLink>;
}
