import { skillGroupSchema } from "./schema";
import { z } from "zod";

export const skills = z.array(skillGroupSchema).parse([
  {
    category: "Programming",
    items: ["Python", "C++", "SQL", "Bash"],
  },
  {
    category: "AI & ML",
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
    items: [
      "AI Agents",
      "Workflow Automation",
      "API Integration",
      "RAG",
      "Prompt Pipelines",
    ],
  },
  {
    category: "Tools",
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
