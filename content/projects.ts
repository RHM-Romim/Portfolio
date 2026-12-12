import { projectSchema } from "./schema";
import { z } from "zod";

// The flagship project you want to highlight.
export const featuredProject = projectSchema.parse({
  name: "Intelligent Network Traffic Monitoring & Threat Detection System",
  period: "2026",
  track: "both",
  tags: ["Python", "XGBoost", "Suricata", "Network Security"],
  description:
    "An intelligent intrusion detection system integrating Suricata and machine learning for real-time network threat monitoring in SME environments.",
  highlights: [
    "Applied XGBoost classification to analyze live network traffic and detect suspicious anomalies.",
    "Designed for practical deployment and low-latency threat monitoring in SME networks.",
  ],
  badge: { letter: "N", color: "indigo" },
});

// Other projects. Add an object to add a project.
export const moreProjects = z.array(projectSchema).parse([
  {
    name: "Heart Disease Diagnosis Support System",
    period: "Academic Project",
    track: "research",
    tags: ["Python", "Scikit-learn", "Pandas", "Healthcare ML"],
    description:
      "Machine learning model predicting heart disease risk from patient clinical data using structured preprocessing, feature analysis, and classification pipelines.",
    badge: { letter: "H", color: "rose" },
  },
]);
