import type { ExperienceContent } from "@/features/profile";

export const experience: ExperienceContent = {
  intro: {
    label: "Experience",
    title: "Engineering, with customers first.",
    description:
      "Before engineering I spent two years on sales and support calls in English, and it still shapes how I listen to users.",
  },
  entries: [
    {
      period: "Feb 2024 – Nov 2026",
      role: "Software Engineer",
      organization: "Avida",
      summary:
        "Product features across web, mobile and internal tools with an international team, plus on-call support with real users.",
    },
    {
      period: "Jul 2023 – Feb 2024",
      role: "Jr Software Developer",
      organization: "Software Allies",
      summary:
        "Scripts that pulled data out of different ERP document formats, built from client requirements.",
    },
    {
      period: "Nov 2022 – Apr 2023",
      role: "Web Developer",
      organization: "Kavel Tech",
      summary: "Responsive websites, including two major redesigns.",
    },
    {
      period: "Jan 2022 – Present",
      role: "Freelance Developer",
      organization: "Independent",
      summary: "Websites and apps for clients, from scoping to delivery.",
    },
    {
      period: "May 2017 – Oct 2019",
      role: "Bilingual Customer Service Representative",
      organization: "Teleperformance & Beliveo",
      summary:
        "Sales, retention and billing calls for a major US telecom provider. At Beliveo, ranked first in sales in some months while working part-time.",
      customerFacing: true,
    },
    {
      period: "2018 – 2023",
      role: "B.Eng. Computer Engineering",
      organization: "Universidad de Guadalajara",
      summary: "CENEVAL Award for Excellence on Mexico’s national exit exam.",
    },
  ],
};
