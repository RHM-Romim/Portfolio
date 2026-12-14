import { z } from "zod";

export const badgeColors = ["indigo", "green", "amber", "rose", "sky", "violet"] as const;
export const socialIcons = ["globe", "rocket", "download", "mail", "send", "book"] as const;
export const tracks = ["engineering", "research", "both", "general"] as const;

const badge = z.object({
  letter: z.string().length(1),
  color: z.enum(badgeColors),
  logo: z.string().optional(),
});

export const evidenceSchema = z.object({
  src: z.string(),
  label: z.string(),
  caption: z.string().optional(),
});

export const momentSchema = z.object({
  src: z.string(),
  title: z.string(),
  caption: z.string().optional(),
  date: z.string().optional(),
});

export const profileSchema = z.object({
  name: z.string(),
  firstName: z.string(),
  role: z.string(),
  avatar: z.string().optional(),
  portrait: z.string().optional(),
  availability: z.string().optional(),
  location: z.string(),
  timeZone: z.string(), // IANA, e.g. "Asia/Dhaka"
  locationNote: z.string().optional(),
  tldr: z.string(),
  email: z.string().email(),
});

export const socialSchema = z.object({
  label: z.string(),
  url: z.string(),
  tooltip: z.string().optional(),
  icon: z.enum(socialIcons).optional(),
  external: z.boolean().default(true),
});

export const experienceSchema = z.object({
  company: z.string(),
  role: z.string(),
  start: z.string(),
  end: z.string(),
  track: z.enum(tracks).default("engineering"),
  badge: badge.optional(),
  highlights: z.array(z.string()).default([]),
  evidence: z.array(evidenceSchema).default([]),
});

export const educationSchema = z.object({
  institution: z.string(),
  degree: z.string(),
  detail: z.string().optional(),
  start: z.string(),
  end: z.string(),
  badge: badge.optional(),
  evidence: z.array(evidenceSchema).default([]),
});

export const courseSchema = z.object({
  title: z.string(),
  provider: z.string(),
  year: z.string().optional(),
  url: z.string().url().optional(),
  track: z.enum(tracks).default("engineering"),
  evidence: z.array(evidenceSchema).default([]),
});

export const projectSchema = z.object({
  name: z.string(),
  url: z.string().url().optional(),
  displayUrl: z.string().optional(),
  period: z.string().optional(),
  track: z.enum(tracks).default("both"),
  tags: z.array(z.string()).default([]),
  description: z.string(),
  highlights: z.array(z.string()).default([]),
  evidence: z.array(evidenceSchema).default([]),
  badge,
});

export const publicationSchema = z.object({
  title: z.string(),
  authors: z.string(),
  venue: z.string(),
  year: z.string(),
  status: z.string().optional(),
  track: z.enum(tracks).default("research"),
  url: z.string().url().optional(),
  bibtex: z.string().optional(),
  evidence: z.array(evidenceSchema).default([]),
});

export const researchSchema = z.object({
  summary: z.string(),
  interests: z.array(z.string()),
});

export const skillGroupSchema = z.object({
  category: z.string(),
  track: z.enum(tracks).default("both"),
  items: z.array(z.string()),
});

export const siteSchema = z.object({
  title: z.string(),
  description: z.string(),
  url: z.string().url(),
  themeColor: z.string(),
  ambientEffects: z.boolean().default(true),
  soundEffects: z.boolean().default(true),
  easterEggMessage: z.string().default("thanks for stopping by!"),
});

export type Profile = z.infer<typeof profileSchema>;
export type Social = z.infer<typeof socialSchema>;
export type SocialIcon = (typeof socialIcons)[number];
export type Experience = z.infer<typeof experienceSchema>;
export type Education = z.infer<typeof educationSchema>;
export type Course = z.infer<typeof courseSchema>;
export type Project = z.infer<typeof projectSchema>;
export type Publication = z.infer<typeof publicationSchema>;
export type Research = z.infer<typeof researchSchema>;
export type SkillGroup = z.infer<typeof skillGroupSchema>;
export type Site = z.infer<typeof siteSchema>;
export type BadgeColor = (typeof badgeColors)[number];
export type Track = (typeof tracks)[number];
export type EvidenceItem = z.infer<typeof evidenceSchema>;
export type Moment = z.infer<typeof momentSchema>;
