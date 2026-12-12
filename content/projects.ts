import { projectSchema } from "./schema";
import { z } from "zod";

// The flagship project you want to highlight.
export const featuredProject = projectSchema.parse({
  name: "Intelligent Network Traffic Monitoring & Threat Detection System",
  period: "2026",
  description:
    "An intelligent intrusion detection system integrating Suricata and machine learning for real-time network threat monitoring in SME environments.",
  highlights: [
    "Applied XGBoost classification to analyze network traffic and detect suspicious activities",
    "Stack: Python, XGBoost, Suricata, Machine Learning, Network Security",
  ],
  badge: { letter: "N", color: "indigo" },
});

// Other projects. Add an object to add a project.
export const moreProjects = z.array(projectSchema).parse([
  {
    name: "Heart Disease Diagnosis Support System",
    period: "Academic Project",
    description:
      "Machine learning model built with Python, Scikit-learn, and Pandas to predict heart disease risk using patient health data, preprocessing, and feature analysis.",
    badge: { letter: "H", color: "rose" },
  },
]);
