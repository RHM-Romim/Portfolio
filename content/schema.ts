import { z } from "zod";

export const badgeColors = ["indigo", "green", "amber", "rose", "sky", "violet"] as const;

const badge = z.object({
  letter: z.string().length(1),
  color: z.enum(badgeColors),
});

export const profileSchema = z.object({
  name: z.string(),
  firstName: z.string(),
  role: z.string(),
  location: z.string(),
  timeZone: z.string(), // IANA, e.g. "Asia/Dhaka"
  tldr: z.string(),
  email: z.string().email(),
});

export const socialSchema = z.object({
  label: z.string(),
  url: z.string(),
  tooltip: z.string().optional(),
  external: z.boolean().default(true),
});

export const experienceSchema = z.object({
  company: z.string(),
  role: z.string(),
  start: z.string(),
  end: z.string(),
});

export const projectSchema = z.object({
  name: z.string(),
  url: z.string().url(),
  displayUrl: z.string().optional(),
  period: z.string().optional(),
  description: z.string(),
  highlights: z.array(z.string()).default([]),
  badge,
});

export const siteSchema = z.object({
  title: z.string(),
  description: z.string(),
  url: z.string().url(),
  themeColor: z.string(),
});

export type Profile = z.infer<typeof profileSchema>;
export type Social = z.infer<typeof socialSchema>;
export type Experience = z.infer<typeof experienceSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Site = z.infer<typeof siteSchema>;
export type BadgeColor = (typeof badgeColors)[number];
