import { projectSchema } from "./schema";
import { z } from "zod";

// The flagship project you want to highlight.
export const featuredProject = projectSchema.parse({
  name: "Intelligent Network Traffic Monitoring & Threat Detection",
  period: "2026",
  track: "both",
  tags: ["Python", "XGBoost", "Suricata", "Network Security"],
  description:
    "Real-time intrusion detection system combining Suricata and XGBoost classification to detect anomalous network traffic in SME environments.",
  highlights: [],
  evidence: [
    {
      src: "/evidence/demo-ids-dashboard.svg",
      label: "Dashboard (Demo)",
      caption: "Demo preview — Suricata + XGBoost live anomaly telemetry dashboard",
    },
    {
      src: "/evidence/demo-ids-arch.svg",
      label: "Architecture (Demo)",
      caption: "Demo preview — End-to-end packet inspection and ML threat classification pipeline",
    },
  ],
  badge: { letter: "N", color: "indigo", logo: "/logos/network-ids.svg" },
});

// Other projects. Add an object to add a project.
export const moreProjects = z.array(projectSchema).parse([
  {
    name: "Heart Disease Diagnosis Support System",
    period: "Academic Project",
    track: "research",
    tags: ["Python", "Scikit-learn", "Pandas"],
    description:
      "Predictive ML pipeline for heart disease risk classification from clinical patient data.",
    badge: { letter: "H", color: "rose", logo: "/logos/heart-ml.svg" },
  },
]);
