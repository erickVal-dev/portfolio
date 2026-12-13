import type { SectionIntro } from "@/components/ui/SectionHeading";
import { defineProjects } from "@/features/projects";

import { avida } from "./avida";
import { diegoPreviene } from "./diegopreviene";
import { suprom } from "./suprom";

export const selectedWorkIntro: SectionIntro = {
  label: "Selected work",
  title: "Three projects, from problem to outcome.",
  description:
    "Each one covers the problem, how I found out what people needed, what I chose to build and leave out, and what happened next.",
};

/** In the order they appear on the home page. */
export const projects = defineProjects([diegoPreviene, avida, suprom]);
