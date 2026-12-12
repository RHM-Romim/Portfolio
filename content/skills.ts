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
      "Prompt Engineering",
      "Scikit-learn",
      "XGBoost",
      "NumPy",
      "Pandas",
    ],
  },
  {
    category: "AI Automation",
    track: "engineering",
    items: [
      "AI Agents",
      "Workflow Automation",
      "API Integration",
      "RAG",
      "Prompt Pipelines",
    ],
  },
  {
    category: "Programming",
    track: "both",
    items: ["Python", "C++", "SQL", "Bash"],
  },
  {
    category: "Tools & Infra",
    track: "engineering",
    items: [
      "Git",
      "GitHub",
      "Linux",
      "Docker",
      "FastAPI",
      "Suricata",
      "Jupyter Notebook",
      "Google Colab",
    ],
  },
]);
