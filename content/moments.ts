import { momentSchema } from "./schema";
import { z } from "zod";

// Optional photo strip shown at the bottom of the "All" tab (conferences, workshops, team/photo sessions).
// Demo placeholders below — replace with your real photos in public/evidence/ or clear to [] to hide.
export const moments = z.array(momentSchema).parse([
  {
    src: "/evidence/demo-moment-1.svg",
    title: "Research Talk",
    caption: "Demo preview — Presenting Hybrid Quantum–HPC research",
    date: "2026",
  },
  {
    src: "/evidence/demo-moment-2.svg",
    title: "AI Agents Workshop",
    caption: "Demo preview — Workflow automation & RAG session in Rajshahi",
    date: "2026",
  },
  {
    src: "/evidence/demo-moment-3.svg",
    title: "Linkfy Team",
    caption: "Demo preview — AI product engineering & automation session",
    date: "2026",
  },
]);
