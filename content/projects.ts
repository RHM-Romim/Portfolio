import { projectSchema } from "./schema";
import { z } from "zod";

// ✏️ The one project you want to highlight.
export const featuredProject = projectSchema.parse({
  name: "Flagship Project",
  url: "https://example.com",
  displayUrl: "example.com",
  period: "01/26 - Present",
  description: "Describe the project you are proudest of in one or two lines.",
  highlights: ["10K+ monthly visitors", "100+ GitHub stars"],
  badge: { letter: "F", color: "indigo" },
});

// ✏️ Smaller projects. Add an object to add a project.
export const moreProjects = z.array(projectSchema).parse([
  {
    name: "Project Two",
    url: "https://example.com/two",
    description: "One-line description of project two.",
    badge: { letter: "T", color: "green" },
  },
  {
    name: "Project Three",
    url: "https://example.com/three",
    description: "One-line description of project three.",
    badge: { letter: "P", color: "amber" },
  },
]);
