import { researchSchema } from "./schema";

// Research profile for academic labs, advisors, and R&D teams.
export const research = researchSchema.parse({
  summary:
    "Exploring the intersection of intelligent systems, hybrid computing architectures, and practical machine learning—from theoretical Q-HPC convergence frameworks to real-time anomaly detection and agentic workflows.",
  interests: [
    "Hybrid Quantum–HPC Systems",
    "Agentic AI & Workflow Automation",
    "ML for Network Intrusion Detection",
    "Applied Predictive Modeling",
  ],
});
