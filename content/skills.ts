import { skillGroupSchema } from "./schema";
import { z } from "zod";

export const skills = z.array(skillGroupSchema).parse([
  {
    category: "AI & ML",
    track: "both",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "LLMs",
      "Scikit-learn",
      "XGBoost",
      "NumPy",
      "Pandas",
    ],
  },
  {
    category: "AI Automation",
    track: "engineering",
    items: ["AI Agents", "RAG", "Workflow Automation", "API Integration", "Prompt Pipelines"],
  },
  {
    category: "Engineering",
    track: "both",
    items: ["Python", "C++", "SQL", "Bash", "FastAPI", "Docker", "Linux", "Git", "Suricata"],
  },
]);
