import type { ImageAsset } from "@/lib/image-asset";

import type { CaseStudySectionKey } from "./case-study-sections";

/** Each project's colour, used for its band, case-study header and phone stage. */
export type ProjectTheme = "butter" | "sage" | "sky";

/** A wide screenshot, or one or two phone screens side by side. */
export type ProjectMedia =
  | { kind: "screenshot"; screenshot: ImageAsset }
  | {
      kind: "phones";
      screens: readonly [ImageAsset] | readonly [ImageAsset, ImageAsset];
    };

export type ProjectDetail = {
  label: string;
  value: string;
  /** Turns the value into a link, for example to the live site. */
  href?: string;
};

export type ProjectFact = {
  value: string;
  label: string;
};

export type Phase = {
  name: string;
  title: string;
  status: "delivered" | "not-started";
};

export type ContentBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "callout"; text: string }
  | { kind: "list"; items: readonly string[] }
  | { kind: "phases"; phases: readonly Phase[] }
  | { kind: "flow"; steps: readonly string[]; caption: string }
  | { kind: "figure"; media: ProjectMedia; caption: string };

export type CaseStudySection = {
  title: string;
  blocks: readonly ContentBlock[];
};

export type CaseStudy = {
  lede: string;
  details: readonly ProjectDetail[];
  facts: readonly [ProjectFact, ProjectFact, ProjectFact];
  sections: Readonly<Record<CaseStudySectionKey, CaseStudySection>>;
};

export type Project = {
  /** The project's URL segment: /projects/<slug>. */
  slug: string;
  name: string;
  /** Shown above the name, for example ["Client project", "2026"]. */
  context: readonly string[];
  /** One sentence for the home page and link previews. */
  summary: string;
  tags: readonly string[];
  theme: ProjectTheme;
  cover: ProjectMedia;
  caseStudy: CaseStudy;
};
