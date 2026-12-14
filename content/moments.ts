import { momentSchema } from "./schema";
import { z } from "zod";

// Optional photo strip shown at the bottom of the "All" tab (conferences, workshops, team/photo sessions).
// Drop images into public/evidence/ and add objects below — stays hidden while empty.
// Example:
// {
//   src: "/evidence/conference-talk.jpg",
//   title: "Research Presentation",
//   caption: "Presenting Hybrid Quantum–HPC findings",
//   date: "2026",
// },
export const moments = z.array(momentSchema).parse([]);
