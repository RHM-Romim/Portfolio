import { experienceSchema } from "./schema";
import { z } from "zod";

// Newest first.
export const experience = z.array(experienceSchema).parse([
  {
    company: "Linkfy",
    role: "Technical Product Specialist",
    start: "08/26",
    end: "Present",
    track: "engineering",
    badge: { letter: "L", color: "sky", logo: "/logos/linkfy.png" },
    highlights: [
      "Build and deploy AI agents and automated workflows to streamline business operations.",
      "Author technical product guides and communicate emerging AI solutions.",
    ],
  },
]);
