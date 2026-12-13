import { siteSchema } from "./schema";

// SEO, metadata, and optional interactive theme effects.
export const site = siteSchema.parse({
  title: "Romim — MD Robiul Hasan Murshed Romim | AI/ML Engineer & Researcher",
  description:
    "Romim (MD Robiul Hasan Murshed Romim) — AI/ML Engineer & Researcher in Rajshahi, Bangladesh. Building AI agents at Linkfy & publishing Hybrid Quantum–HPC research (Taylor & Francis).",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://rhm-romim.github.io",
  themeColor: "#fbfaf6",
  ambientEffects: true,
  soundEffects: true,
  easterEggMessage: "thanks for stopping by!",
});
