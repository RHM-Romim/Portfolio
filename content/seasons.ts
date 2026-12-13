import { z } from "zod";
import type { FestivalId, SeasonId } from "@/features/seasons/calendar";

const seasonMetaSchema = z.object({
  nameEn: z.string(),
  nameBn: z.string(),
  note: z.string(),
  dayThemeColor: z.string(),
  nightThemeColor: z.string(),
});

const festivalMetaSchema = z.object({
  label: z.string(),
  respectful: z.boolean().default(false),
});

const seasonsConfigSchema = z.object({
  mode: z.enum(["auto", "grishma", "barsha", "sharat", "hemanta", "sheet", "basanta"]),
  liveWeather: z.boolean().default(true),
  coordinates: z
    .object({ latitude: z.number(), longitude: z.number() })
    .default({ latitude: 24.3745, longitude: 88.6042 }),
  festivalsEnabled: z.boolean().default(true),
  // Lunar Eid dates (YYYY-MM-DD in Asia/Dhaka) — update yearly if desired.
  eidDates: z.array(z.string()).default([]),
  seasons: z.object({
    grishma: seasonMetaSchema,
    barsha: seasonMetaSchema,
    sharat: seasonMetaSchema,
    hemanta: seasonMetaSchema,
    sheet: seasonMetaSchema,
    basanta: seasonMetaSchema,
  }),
  festivals: z.object({
    boishakh: festivalMetaSchema,
    ekushey: festivalMetaSchema,
    independence: festivalMetaSchema,
    victory: festivalMetaSchema,
    eid: festivalMetaSchema,
  }),
});

export type SeasonMeta = z.infer<typeof seasonMetaSchema>;

// Edit seasonal mode ("auto" or lock to a specific season), notes, and Eid dates here.
export const seasonsConfig = seasonsConfigSchema.parse({
  mode: "auto",
  liveWeather: true,
  // Rajshahi, Bangladesh coordinates for Open-Meteo live weather
  coordinates: { latitude: 24.3745, longitude: 88.6042 },
  festivalsEnabled: true,
  eidDates: [],
  seasons: {
    grishma: {
      nameEn: "Grishma",
      nameBn: "গ্রীষ্ম",
      note: "38°c in rajshahi, mangoes incoming",
      dayThemeColor: "#f3eee7",
      nightThemeColor: "#201c18",
    },
    barsha: {
      nameEn: "Barsha",
      nameBn: "বর্ষা",
      note: "it's raining, so i'm training",
      dayThemeColor: "#ecf2f1",
      nightThemeColor: "#182124",
    },
    sharat: {
      nameEn: "Sharat",
      nameBn: "শরৎ",
      note: "kash phool season, clear skies",
      dayThemeColor: "#eef2f7",
      nightThemeColor: "#191e28",
    },
    hemanta: {
      nameEn: "Hemanta",
      nameBn: "হেমন্ত",
      note: "nabanna — golden harvest in rajshahi",
      dayThemeColor: "#f2efe6",
      nightThemeColor: "#1f1d17",
    },
    sheet: {
      nameEn: "Sheet",
      nameBn: "শীত",
      note: "foggy morning, warm pitha",
      dayThemeColor: "#edf1f5",
      nightThemeColor: "#1a1e24",
    },
    basanta: {
      nameEn: "Basanta",
      nameBn: "বসন্ত",
      note: "pohela falgun & shimul blooms",
      dayThemeColor: "#f4eeee",
      nightThemeColor: "#211a1d",
    },
  },
  festivals: {
    boishakh: { label: "শুভ নববর্ষ · shubho noboborsho", respectful: false },
    ekushey: { label: "একুশে ফেব্রুয়ারি · international mother language day", respectful: true },
    independence: { label: "স্বাধীনতা দিবস · independence day", respectful: false },
    victory: { label: "বিজয় দিবস · victory day", respectful: false },
    eid: { label: "ঈদ মোবারক · eid mubarak", respectful: false },
  },
});

export type SeasonsConfig = typeof seasonsConfig;
export type { SeasonId, FestivalId };
