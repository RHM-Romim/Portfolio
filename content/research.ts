import { researchSchema } from "./schema";

// Research profile for academic labs, advisors, and R&D teams.
export const research = researchSchema.parse({
  summary: "",
  interests: [
    "Hybrid Quantum–HPC Systems",
    "Agentic AI & Workflow Automation",
    "ML for Network Intrusion Detection",
    "Applied Predictive Modeling",
  ],
});
