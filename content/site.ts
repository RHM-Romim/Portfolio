import { siteSchema } from "./schema";

// SEO, metadata, and optional interactive theme effects.
export const site = siteSchema.parse({
  title: "MD Robiul Hasan Murshed Romim – AI/ML Engineer & Researcher",
  description:
    "Personal portfolio of MD Robiul Hasan Murshed Romim — AI/ML Engineer & Researcher based in Rajshahi, Bangladesh.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  themeColor: "#FFFBF4",
  ambientEffects: true,
  soundEffects: true,
  easterEggMessage: "thanks for stopping by!",
});
