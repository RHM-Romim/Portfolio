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
  },
]);
