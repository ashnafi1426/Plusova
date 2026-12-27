import { z } from "zod";

const mediaUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine((val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"), {
    message: "Must be a valid URL or path",
  });

export const teamCreateSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  role: z.string().trim().min(2, "Role is required").max(100),
  bio: z.string().trim().min(10, "Bio must be at least 10 characters").max(1000),
  photoUrl: mediaUrlSchema,
  linkedinUrl: z.string().trim().url().nullable().optional(),
  instagramUrl: z.string().trim().url().nullable().optional(),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export const teamUpdateSchema = teamCreateSchema.partial();

export const teamReorderSchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
});

export type TeamCreateInput = z.infer<typeof teamCreateSchema>;
export type TeamUpdateInput = z.infer<typeof teamUpdateSchema>;
