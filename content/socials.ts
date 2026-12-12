import { socialSchema } from "./schema";
import { z } from "zod";

// Add, remove or reorder links. `tooltip` shows on hover.
export const socials = z.array(socialSchema).parse([
  {
    label: "linkedin",
    url: "https://linkedin.com/in/rhm-romim",
    tooltip: "linkedin.com/in/rhm-romim",
  },
  {
    label: "github",
    url: "https://github.com/RHM-Romim",
    tooltip: "github.com/RHM-Romim",
  },
  {
    label: "resume",
    url: "/pdfs/resume.pdf",
    tooltip: "Download PDF",
  },
]);
