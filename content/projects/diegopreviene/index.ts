import { type Project, standardCaseStudySections } from "@/features/projects";

import landingPageDesktop from "./landing-page-desktop.png";
import landingPageMobileGoals from "./landing-page-mobile-goals.png";
import landingPageMobileHero from "./landing-page-mobile-hero.png";

export const diegoPreviene: Project = {
  slug: "diegopreviene",
  name: "DiegoPreviene",
  context: ["Client project", "2026"],
  summary:
    "Turned an insurance advisor’s wish list into a four-phase plan, then designed and launched the first phase.",
  tags: ["Discovery", "Scoping", "Statement of work", "Design", "Build"],
  theme: "butter",
  cover: {
    kind: "screenshot",
    screenshot: {
      image: landingPageDesktop,
      alt: "DiegoPreviene landing page: Diego’s photo next to the headline and a button to find your protection strategy",
    },
  },
  caseStudy: {
    lede: "An independent insurance advisor wanted a site that brings him leads. I turned his wish list into a four-phase plan, then designed and launched the first phase.",
    details: [
      { label: "My role", value: "Discovery, scope, design and build" },
      { label: "Client", value: "Diego Chávez, insurance advisor" },
      { label: "Status", value: "Phase 1 live, later phases not started" },
      {
        label: "Live site",
        value: "Visit the site",
        href: "https://diegopreviene-web--diegopreviene-web.us-central1.hosted.app/",
      },
    ],
    facts: [
      { value: "~2 weeks", label: "from the first call to a live site" },
      { value: "3", label: "design rounds before approval" },
      { value: "4", label: "phases scoped and priced" },
    ],
    sections: standardCaseStudySections({
      problem: {
        title: "A one-person business that needed leads, not admin work",
        blocks: [
          {
            kind: "paragraph",
            text: "Diego sells insurance on his own, so every new client comes from his network and his personal brand. His old site was a simple landing page he didn’t like.",
          },
          {
            kind: "paragraph",
            text: "He wanted visitors to see who he is, pick the kind of protection they need, answer a few questions, get an estimate and book a call. He also wanted one place to follow up with those leads.",
          },
          {
            kind: "callout",
            text: "The question I framed it around was how a one-person business turns visitors into conversations without adding admin work for him.",
          },
        ],
      },
      discovery: {
        title:
          "Keeping what worked in his references, and dropping what didn’t",
        blocks: [
          {
            kind: "paragraph",
            text: "We started with a call where he walked me through his goals and showed me sites from other advisors, their questionnaires and a PDF with his own draft questions. I also checked what he already had, like his old site, his hosting and any client data, and he shared his brand kit.",
          },
          {
            kind: "paragraph",
            text: "His references had a good order of information but looked generic, with mixed fonts, template components and weak colour contrast. I kept the structure and built the visual design on his own brand instead.",
          },
          { kind: "subheading", text: "Build or buy" },
          {
            kind: "paragraph",
            text: "A friend had recommended an all-in-one CRM with a monthly subscription. He only needed a small part of it, so I proposed building just that part, with no subscription. For the platform I recommended Firebase, which keeps hosting and the database in one place and is free within its limits, and I set budget alerts to warn him before any unexpected bill.",
          },
          {
            kind: "figure",
            media: {
              kind: "phones",
              screens: [
                {
                  image: landingPageMobileHero,
                  alt: "The approved design on a phone: Diego’s photo, the headline and the call to action",
                },
                {
                  image: landingPageMobileGoals,
                  alt: "The approved design on a phone: six goals to choose from, such as securing retirement or protecting your family",
                },
              ],
            },
            caption:
              "The approved design on mobile: the hero, and the goal picker where the phase 2 questionnaire was going to start.",
          },
        ],
      },
      scope: {
        title: "Four phases, paid one at a time",
        blocks: [
          {
            kind: "phases",
            phases: [
              {
                name: "Phase 1",
                title: "Brand, design and landing page",
                status: "delivered",
              },
              {
                name: "Phase 2",
                title: "Questionnaire with four tracks and estimates",
                status: "not-started",
              },
              {
                name: "Phase 3",
                title: "Dashboard, lead tracking and metrics",
                status: "not-started",
              },
              {
                name: "Phase 4",
                title: "Call booking, emails and launch",
                status: "not-started",
              },
            ],
          },
          {
            kind: "paragraph",
            text: "The landing page went first because he needed something to share with clients right away, even before the questionnaire existed. Paying phase by phase kept his risk low.",
          },
          {
            kind: "paragraph",
            text: "The statement of work also said what was out of scope, such as replacing his insurance admin system, WhatsApp automation or email campaigns. He would supply and validate the financial formulas and I would implement them, so the estimates stayed his professional call.",
          },
          {
            kind: "paragraph",
            text: "I wrote the success metrics into the scope before building anything:",
          },
          {
            kind: "list",
            items: [
              "Visitors",
              "Questionnaires started and completed",
              "Completion rate",
              "Leads by type of protection",
              "Calls booked",
              "Visit-to-call rate",
            ],
          },
        ],
      },
      results: {
        title: "Live in two weeks, then stopped for budget",
        blocks: [
          {
            kind: "paragraph",
            text: "It took about two weeks from kickoff to launch, with three design rounds. Most changes were layout and wording, plus new photos and testimonials he got during the project. He approved the final site with almost no feedback and started sharing it with his clients.",
          },
          {
            kind: "paragraph",
            text: "After launch he asked for time to save for the next phase, then told me he had no budget to continue. I offered a smaller quote for the remaining scope, and it still didn’t fit.",
          },
        ],
      },
      lessons: {
        title:
          "Show the whole product early, and size the first release to the budget",
        blocks: [
          {
            kind: "paragraph",
            text: "A clickable prototype of the questionnaire and dashboard during phase one would have let him see what the later phases were worth before deciding on budget.",
          },
          {
            kind: "paragraph",
            text: "Given how tight his budget was, a smaller first version with the landing page, one questionnaire track and email alerts would have brought him leads sooner.",
          },
        ],
      },
    }),
  },
};
