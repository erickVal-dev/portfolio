import type { Metadata } from "next";

import { aiPractices } from "@content/ai-practices";
import { experience } from "@content/experience";
import { profile } from "@content/profile";
import { projects, selectedWorkIntro } from "@content/projects";
import { AiPracticesTable } from "@/features/ai-practices";
import { ExperienceTimeline, Hero } from "@/features/profile";
import { SelectedWork } from "@/features/projects";
import { siteSections } from "@/lib/navigation";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero profile={profile} />
      <SelectedWork
        id={siteSections.work.id}
        intro={selectedWorkIntro}
        projects={projects}
      />
      <AiPracticesTable id={siteSections.ai.id} content={aiPractices} />
      <ExperienceTimeline
        id={siteSections.experience.id}
        content={experience}
      />
    </>
  );
}
