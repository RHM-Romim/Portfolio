import { experienceSchema } from "./schema";
import { z } from "zod";

// Newest first.
export const experience = z.array(experienceSchema).parse([
  {
    company: "Linkfy",
    role: "Technical Product Specialist",
    start: "08/26",
    end: "Present",
    badge: { letter: "L", color: "sky" },
    highlights: [
      "Develop and explore AI agents and workflow automation solutions.",
      "Implement AI-powered workflows to streamline business processes and repetitive tasks.",
      "Create technical content and communicate product features, solutions, and emerging technologies.",
    ],
  },
]);
