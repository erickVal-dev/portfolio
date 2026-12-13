import type { Project } from "@/features/projects";

import firstSteps from "./first-steps.png";
import monthRecap from "./month-recap.png";
import paymentsAndInvoices from "./payments-and-invoices.png";
import userHistory from "./user-history.png";

export const avida: Project = {
  slug: "avida",
  name: "Avida",
  context: ["Software Engineer", "2024–2026"],
  summary:
    "Features that helped new clients get started, gave coaches a full client history and took manual lookups off the support team.",
  tags: ["Onboarding", "Engagement", "Internal tools", "Support"],
  theme: "sage",
  cover: {
    kind: "phones",
    screens: [
      {
        image: firstSteps,
        alt: "Avida home screen with the Getting Started checklist: one of six steps done and the next one highlighted",
      },
      {
        image: monthRecap,
        alt: "Avida month-one recap listing workouts, habits, check-ins and meals tracked, with buttons to share it or send it to the coach",
      },
    ],
  },
  caseStudy: {
    lede: "A fitness and nutrition coaching app, mostly for US clients, with coaches ranging from a handful of clients to thousands. I owned features from request to release. The ones here gave new clients, coaches and the support team context they were missing.",
    details: [
      {
        label: "My role",
        value: "Engineer responsible for features, from request to release",
      },
      { label: "Team", value: "International product and design team" },
      { label: "Product", value: "Mobile app and coach web dashboard" },
    ],
    facts: [
      {
        value: "~9 in 10",
        label: "new users interacted with the first steps in their first days",
      },
      { value: "8", label: "activity categories in a client’s history" },
      { value: "3", label: "groups served: clients, coaches and support" },
    ],
    // Several features, so each gets its own section: problem, build, result.
    sections: [
      {
        key: "overview",
        label: "Overview",
        title: "Three groups that were missing context",
        blocks: [
          {
            kind: "paragraph",
            text: "Many new clients didn’t explore the app in their first days. Coaches and their assistants had no single place to see what a client had done. And on support, every ticket started with someone looking up the client by hand.",
          },
          {
            kind: "callout",
            text: "Each feature below puts what people need in front of them when they need it, so nobody has to ask or search.",
          },
          {
            kind: "paragraph",
            text: "Requests came from the product team and the CEO, first as Slack messages and later as full product requirement documents. For each one, I refined the request, wrote the technical design, recorded the decisions and kept its status up to date in Notion.",
          },
        ],
      },
      {
        key: "first-steps",
        label: "First steps",
        title: "A clear path through the first days",
        heading: "label",
        blocks: [
          { kind: "subheading", text: "The problem" },
          {
            kind: "paragraph",
            text: "Our analytics showed that many new clients didn’t explore the app in their first days. The team saw that early drop-off as a risk for engagement once coaching started and for cancellations after the first month.",
          },
          { kind: "subheading", text: "What I built" },
          {
            kind: "paragraph",
            text: "Clients often opened the app before coaching started. The first-steps checklist shows what’s done and what comes next. Each step opens the screen where it gets done. Steps that need a coach stay locked until coaching begins, so nobody hits a dead end.",
          },
          { kind: "subheading", text: "The result" },
          {
            kind: "paragraph",
            text: "About nine in ten new users interacted with the checklist in their first days.",
          },
        ],
      },
      {
        key: "month-one-recap",
        label: "Month-one recap",
        title: "Showing clients what they achieved in month one",
        heading: "label",
        blocks: [
          { kind: "subheading", text: "The problem" },
          {
            kind: "paragraph",
            text: "The same early drop-off was a risk for cancellations after the first month, so the end of that month mattered as much as the first days.",
          },
          { kind: "subheading", text: "What I built" },
          {
            kind: "paragraph",
            text: "After the first month, the recap shows what the client achieved: workouts, habits, check-ins, meals, messages with the coach and measurement changes. Clients can share it or send it to their coach.",
          },
          { kind: "subheading", text: "The result" },
          {
            kind: "paragraph",
            text: "A client told her coach the recap motivated her, because it showed her progress, including the weight she had lost. The company shared her message in an Instagram story.",
          },
        ],
      },
      {
        key: "user-history",
        label: "User History",
        title: "One timeline of everything a client does",
        heading: "label",
        blocks: [
          { kind: "subheading", text: "The problem" },
          {
            kind: "paragraph",
            text: "Coaches and their assistants had no single view of what a client had done.",
          },
          { kind: "subheading", text: "What I built" },
          {
            kind: "paragraph",
            text: "Before designing the coach view, I listed every type of event a client produces, such as onboarding, subscription changes, workouts, check-ins, habits and meals. I kept the ones useful to coaches and support, grouped them into eight categories and designed how to store them.",
          },
          {
            kind: "figure",
            media: {
              kind: "screenshot",
              screenshot: {
                image: userHistory,
                alt: "Avida coach dashboard: a client’s history as a dated timeline of subscription, payment and workout events, with a filter listing eight activity categories",
              },
            },
            caption:
              "User History in the coach dashboard: one timeline per client, filtered by category. Test account, with personal details blurred.",
          },
          {
            kind: "paragraph",
            text: "The product team also wanted every chat message copied into User History, so an AI could read a client’s whole history in one place. I pushed back because it would have duplicated our largest collection. We could already fetch messages from the chat collection when we needed them. A teammate was also building a way to pull the important facts about each client out of the messages, which was the better source. The team agreed.",
          },
          { kind: "subheading", text: "The result" },
          {
            kind: "paragraph",
            text: "User History gave coaches and their assistants one place to review a client, helped us debug problems and later became a source of client context for AI agents.",
          },
        ],
      },
      {
        key: "support-context",
        label: "Support context",
        title: "Client details on every ticket, without a lookup",
        heading: "label",
        blocks: [
          { kind: "subheading", text: "The problem" },
          {
            kind: "paragraph",
            text: "The slow part of a support ticket was working out who the client was. The team switched tabs, copied details and searched the dashboard by hand before they could even start on the answer.",
          },
          { kind: "subheading", text: "What I built" },
          {
            kind: "paragraph",
            text: "Rather than build a new tool for support, I brought the information into the one they already used.",
          },
          {
            kind: "flow",
            steps: [
              "A client writes to support and Pylon opens a ticket",
              "Pylon sends the client’s name, email and phone to our endpoint",
              "The endpoint finds the client in our database",
              "A runbook adds their email, dashboard link and subscription status to the ticket",
            ],
            caption:
              "How client details reach a support ticket without anyone looking them up. I built the endpoint and set up the runbook in Pylon.",
          },
          { kind: "subheading", text: "The result" },
          {
            kind: "paragraph",
            text: "Support stopped switching tabs and copying client details by hand, because each ticket now arrived with them.",
          },
        ],
      },
      {
        key: "also-shipped",
        label: "Also shipped",
        title: "Payments and invoices",
        blocks: [
          {
            kind: "paragraph",
            text: "A payments and invoices screen, where clients update their card and see their past invoices.",
          },
          {
            kind: "figure",
            media: {
              kind: "phones",
              screens: [
                {
                  image: paymentsAndInvoices,
                  alt: "Avida payments and invoices screen: the saved card with an edit button and two paid invoices",
                },
              ],
            },
            caption:
              "Payments and invoices in the app. Test account and test card, with invoice numbers blurred.",
          },
        ],
      },
      {
        key: "lessons",
        label: "What I’d do differently",
        title: "Agree on the outcome metric before building",
        blocks: [
          {
            kind: "paragraph",
            text: "The first steps were clearly used, but we never tied them to first-month cancellations, so we can’t say whether they changed retention. Next time I’d agree up front on the comparison that would show it, such as first-month cancellations for clients who finished the steps against those who didn’t.",
          },
          {
            kind: "paragraph",
            text: "The same goes for support context: a rough before-and-after of the minutes spent on each ticket would have turned “it saves time” into a number.",
          },
        ],
      },
    ],
  },
};
