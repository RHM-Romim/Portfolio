import { courseSchema } from "./schema";
import { z } from "zod";

// Courses & certifications. Tag each with track: "engineering" | "research" | "both" | "general"
// so it automatically appears under the matching filter tab.
// Example:
// {
//   title: "Machine Learning Specialization",
//   provider: "DeepLearning.AI · Stanford",
//   year: "2026",
//   track: "engineering",
// },
export const courses = z.array(courseSchema).parse([]);
