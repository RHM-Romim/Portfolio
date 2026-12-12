import { siteSchema } from "./schema";

// ✏️ SEO and metadata.
export const site = siteSchema.parse({
  title: "Your Name – Software Engineer & Designer",
  description: "Personal portfolio of Your Name.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  themeColor: "#FFFBF4",
});
