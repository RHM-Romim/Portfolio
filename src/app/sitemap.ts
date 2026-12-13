import type { MetadataRoute } from "next";
import { site } from "@content";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url.replace(/\/$/, "");
  return [
    { url: `${base}/`, lastModified: new Date(), changeFrequency: "monthly", priority: 1 },
    { url: `${base}/resume/`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
  ];
}
