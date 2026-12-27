import { z } from "zod";

const openingHourSchema = z.object({
  days: z.string().trim().min(1).max(80),
  hours: z.string().trim().min(1).max(80),
});

const proofStatSchema = z.object({
  label: z.string().trim().min(1).max(80),
  value: z.string().trim().min(1).max(30),
  suffix: z.string().trim().max(15),
});

const settingsSchema = z.object({
  companyName: z.string().trim().min(2).max(100),
  tagline: z.string().trim().min(5).max(200),
  aboutShort: z.string().trim().min(10).max(1000),
  phonePrimary: z.string().trim().min(7).max(30),
  phoneSecondary: z.string().trim().min(7).max(30),
  email: z.string().trim().email(),
  whatsappNumber: z.string().trim().min(7).max(30),
  telegramHandle: z.string().trim().min(2).max(60),
  address: z.string().trim().min(3).max(200),
  mapEmbedUrl: z.string().trim().url().max(1000),
  openingHours: z.array(openingHourSchema).min(1).max(7),
  facebookUrl: z.string().trim().url(),
  tiktokUrl: z.string().trim().url(),
  instagramUrl: z.string().trim().url(),
  defaultOgImageUrl: z.string().trim().min(1).max(500),
  aboutImageUrl: z.string().trim().max(500).nullable().optional(),
  proofStats: z.array(proofStatSchema).min(1).max(6),
});

export const settingsUpdateSchema = settingsSchema.partial();

export type SettingsUpdateInput = z.infer<typeof settingsUpdateSchema>;
