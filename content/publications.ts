import { publicationSchema } from "./schema";
import { z } from "zod";

// Research papers and book chapters.
export const publications = z.array(publicationSchema).parse([
  {
    title:
      "Architectural Convergence: A Theoretical and Applied Framework for Hybrid Quantum-High Performance Computing (Q-HPC) Systems",
    authors: "Md. Ishtiaq Ahmed, Mst Nurtaz Jahan, and Md. Robiul Hasan Murshed Romim",
    venue: "Taylor & Francis Books Reviews",
    status: "Accepted",
    year: "2026",
    evidence: [
      {
        src: "/evidence/demo-acceptance.svg",
        label: "Acceptance (Demo)",
        caption: "Demo preview — Replace with your real Taylor & Francis acceptance screenshot",
      },
    ],
    bibtex: `@incollection{ahmed2026qhpc,
  author    = {Ahmed, Md. Ishtiaq and Jahan, Mst Nurtaz and Romim, Md. Robiul Hasan Murshed},
  title     = {Architectural Convergence: A Theoretical and Applied Framework for Hybrid Quantum-High Performance Computing (Q-HPC) Systems},
  booktitle = {Taylor \\& Francis Books Reviews},
  year      = {2026},
  note      = {Accepted}
}`,
  },
]);
