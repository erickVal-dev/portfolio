import type { AiPracticesContent } from "@/features/ai-practices";

export const aiPractices: AiPracticesContent = {
  intro: {
    label: "How I work with AI",
    title: "A fast teammate I always check.",
    description: "What has worked for me and what I still watch for.",
  },
  groups: [
    {
      icon: "check-circle",
      label: "What worked",
      practices: [
        {
          icon: "repeat",
          title: "Turning repeated work into a team tool",
          description:
            "While leading the migration of our server functions off a deprecated Node version, I turned my own agent sessions into a reusable skill after the first 50 of about 200. I shared it with the team. The remaining 150 or so were all migrated with it.",
        },
        {
          icon: "sparkles",
          title: "Prompts managed like product",
          description:
            "I built and iterated on skills and prompts, managed in Langfuse, for investigating production issues, reviewing pull requests and turning requirements into tickets.",
        },
      ],
    },
    {
      icon: "alert-circle",
      label: "What I watch for",
      practices: [
        {
          icon: "eye",
          title: "Output that looks right but isn’t",
          description:
            "Redundant code, inefficient architecture and wording that sounds generated. I review all of it before it reaches production or a user.",
        },
        {
          icon: "compass",
          title: "Knowing where it belongs",
          description:
            "When the product team wanted every chat message copied into one place for an AI to read, I pushed back. A teammate was building a way to pull the important facts about each client out of the messages. That was more useful than duplicating our largest collection.",
        },
      ],
    },
  ],
};
