import type { Metadata } from "next";

import { aiPractices } from "@content/ai-practices";
import { experience } from "@content/experience";
import { profile } from "@content/profile";
import { projects, selectedWorkIntro } from "@content/projects";
import { AiPractices } from "@/features/ai-practices";
import { ExperienceTimeline, Hero } from "@/features/profile";
import { SelectedWork } from "@/features/projects";
import { siteSections } from "@/lib/navigation";

import { baseOpenGraph } from "@/app/site-metadata";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...baseOpenGraph, url: "/" },
};

export default function HomePage() {
  return (
    // Sections own the space above them; the page owns the space before the footer.
    <div className="pb-20 lg:pb-28">
      <Hero profile={profile} />
      <SelectedWork
        id={siteSections.work.id}
        intro={selectedWorkIntro}
        projects={projects}
      />
      <AiPractices id={siteSections.ai.id} content={aiPractices} />
      <ExperienceTimeline
        id={siteSections.experience.id}
        content={experience}
      />
    </div>
  );
}
