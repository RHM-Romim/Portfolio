import { socialSchema } from "./schema";
import { z } from "zod";

// ✏️ Add, remove or reorder links. `tooltip` shows on hover.
export const socials = z.array(socialSchema).parse([
  { label: "twitter/x", url: "https://x.com/", tooltip: "x.com/yourhandle" },
  { label: "linkedin", url: "https://linkedin.com/in/", tooltip: "linkedin.com/in/you" },
  { label: "github", url: "https://github.com/RHM-Romim", tooltip: "github.com/RHM-Romim" },
  { label: "resume", url: "/pdfs/resume.pdf", tooltip: "Download PDF" },
]);
