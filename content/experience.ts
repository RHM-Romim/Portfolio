import { experienceSchema } from "./schema";
import { z } from "zod";

// ✏️ Newest first.
export const experience = z.array(experienceSchema).parse([
  { company: "Company One", role: "Senior Engineer", start: "04/24", end: "Present" },
  { company: "Company Two", role: "Software Engineer", start: "01/22", end: "03/24" },
]);
