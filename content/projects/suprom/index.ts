import { type Project, standardCaseStudySections } from "@/features/projects";

import home from "./home.png";
import projectRegistration from "./project-registration.png";

export const suprom: Project = {
  slug: "suprom",
  name: "SUPROM",
  context: ["Capstone", "Universidad de Guadalajara", "2023"],
  summary:
    "One place to submit and track capstone proposals instead of long email chains, re-scoped to ship when our team went from four people to two.",
  tags: ["Discovery", "Re-scoping", "Delivery"],
  theme: "sky",
  cover: {
    kind: "screenshot",
    screenshot: {
      image: home,
      alt: "SUPROM home page: the navigation bar with project search, and the platform’s full name, Sistema Universitario de Proyectos Modulares",
    },
  },
  caseStudy: {
    lede: "At my university, capstone proposals moved through long email chains. Our team set out to give students, advisors and the review board one place for them, then re-scoped the plan to deliver it when the team shrank from four people to two.",
    details: [
      {
        label: "My role",
        value: "Requirements, design and build, shared with one teammate",
      },
      { label: "Stack", value: "React, ASP.NET Core and SQL Server" },
      {
        label: "Code",
        value: "View on GitHub",
        href: "https://github.com/ifdaias/suprom",
      },
    ],
    facts: [
      { value: "4 → 2", label: "people on the team, mid-project" },
      {
        value: "~25",
        label: "proposals in one semester, for Computer Engineering alone",
      },
      {
        value: "4",
        label: "roles: student, advisor, judge and coordinator",
      },
    ],
    sections: standardCaseStudySections({
      problem: {
        title: "Proposals lost in email",
        blocks: [
          {
            kind: "paragraph",
            text: "Students sent their capstone proposals and documents by email, and it wasn’t always clear where to send what. Board members told us that managing proposals over email got messy. In my semester there were around 25 proposals for Computer Engineering alone.",
          },
          {
            kind: "callout",
            text: "How could students, advisors and the board follow every proposal in one place, without the email chain?",
          },
        ],
      },
      discovery: {
        title: "Four roles around one proposal",
        blocks: [
          {
            kind: "paragraph",
            text: "Talking with board members, we mapped who touches a proposal: the student who submits it, the advisor, the judges who review it and the coordinator. Each needed different access, so the system needed roles from the start.",
          },
          {
            kind: "paragraph",
            text: "Only students and university staff should get in, so the system checks student codes and university email addresses.",
          },
        ],
      },
      scope: {
        title: "Cutting to one degree program to finish on time",
        blocks: [
          {
            kind: "paragraph",
            text: "The original plan, for four people, covered the proposal flows and requirements of several degree programs. Mid-project, the team went from four people to two: one member left, and another stopped delivering, including the requirements document, and was taken off the project.",
          },
          {
            kind: "paragraph",
            text: "With half the team and a fixed graduation date, we narrowed the scope to Computer Engineering, and I took over the missing work. We had to defend the smaller team and scope to the board, and they accepted the changes.",
          },
          { kind: "subheading", text: "What we kept" },
          {
            kind: "list",
            items: [
              "Sign-in limited to students and university staff",
              "Proposal registration in steps, with team members and documents",
              "Project status, and comments from reviewers",
              "Search across past projects",
              "A chatbot that answers common questions",
            ],
          },
          {
            kind: "paragraph",
            text: "What we cut: the flows and requirements of the other degree programs.",
          },
          {
            kind: "figure",
            media: {
              kind: "screenshot",
              screenshot: {
                image: projectRegistration,
                alt: "SUPROM proposal registration form, empty, with fields for the project lead’s name, student code, degree program, WhatsApp, institutional email and semester, and a button to add team members",
              },
            },
            caption:
              "Registering a proposal: the project lead’s details, then team members. Screen from our final report.",
          },
        ],
      },
      results: {
        title: "Delivered, defended and handed over",
        blocks: [
          {
            kind: "paragraph",
            text: "We presented SUPROM as our capstone project, the reduced scope was accepted, and we graduated on time.",
          },
          {
            kind: "paragraph",
            text: "We handed the code and documentation to the department, who said they could keep iterating on it because the tool was needed. I graduated soon after, so I don’t know whether they followed up. Our report listed mobile support as the next step.",
          },
        ],
      },
      lessons: {
        title: "Act on warning signs early, and plan the handover",
        blocks: [
          {
            kind: "paragraph",
            text: "We waited too long to act when deliverables went missing. Small weekly deliverables would have shown the problem in the first weeks instead of near a deadline.",
          },
          {
            kind: "paragraph",
            text: "We handed over code and documents but no owner. Next time I’d agree with the department, before the end, on who would maintain the tool and what the first improvements should be.",
          },
        ],
      },
    }),
  },
};
