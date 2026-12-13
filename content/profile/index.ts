import type { Profile } from "@/features/profile";

import photo from "./erick-valdivia.jpg";

export const profile: Profile = {
  name: "Erick Valdivia",
  location: "Guadalajara, México",
  languages: "Spanish & English",
  headline: {
    lead: "Software engineer,",
    emphasis: "moving into product management.",
  },
  intro:
    "I’ve spent more than three years shipping web and mobile products. Before that, I spent two years on the phone with customers. The part I enjoy most happens before the code, when I work out what people actually need and the simplest way to get them there.",
  description:
    "Software engineer moving into product management. Case studies on discovery, scoping and delivery: a client website, a coaching app and a university platform.",
  siteUrl: "https://erickvaldivia.com",
  photo: {
    image: photo,
    alt: "Erick Valdivia smiling in front of orange marigold decorations",
  },
  contact: {
    email: "erickval.dev@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/erick-valdivia-vazquez",
    resumeHref: "/erick-valdivia-resume.pdf",
  },
};
