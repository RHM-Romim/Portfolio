import { siteSchema } from "./schema";

// SEO and metadata.
export const site = siteSchema.parse({
  title: "MD Robiul Hasan Murshed Romim – AI Automation & ML Engineer",
  description:
    "Personal portfolio of MD Robiul Hasan Murshed Romim — AI Automation & Machine Learning Engineer based in Rajshahi, Bangladesh.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  themeColor: "#FFFBF4",
});
