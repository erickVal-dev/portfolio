import type { IconName } from "@/components/ui/Icon";
import type { SectionIntro } from "@/components/ui/SectionHeading";

export type AiPractice = {
  icon: IconName;
  title: string;
  description: string;
};

export type AiPracticeGroup = {
  icon: IconName;
  label: string;
  practices: readonly [AiPractice, ...AiPractice[]];
};

export type AiPracticesContent = {
  intro: SectionIntro;
  groups: readonly AiPracticeGroup[];
};
