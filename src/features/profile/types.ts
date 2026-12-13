import type { SectionIntro } from "@/lib/section-intro";
import type { ImageAsset } from "@/lib/image-asset";

export type ContactDetails = {
  email: string;
  linkedinUrl: string;
  /** Path of the résumé PDF in public/. */
  resumeHref: string;
};

export type Profile = {
  name: string;
  location: string;
  languages: string;
  /** Split so the second part can be set in the accent colour. */
  headline: { lead: string; emphasis: string };
  intro: string;
  /** For search results and link previews. */
  description: string;
  siteUrl: string;
  photo: ImageAsset;
  contact: ContactDetails;
};

export type ExperienceEntry = {
  period: string;
  role: string;
  organization: string;
  summary: string;
  /** Marks roles spent working directly with customers. */
  customerFacing?: boolean;
};

export type ExperienceContent = {
  intro: SectionIntro;
  entries: readonly ExperienceEntry[];
};
