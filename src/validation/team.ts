import { z } from "zod";

const mediaUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine((val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"), {
    message: "Must be a valid URL or path",
  });

const optionalUrlSchema = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => {
    if (typeof val !== "string") return null;
    const trimmed = val.trim();
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine(
    (val) => val === null || /^https?:\/\/.+/.test(val),
    { message: "Must be a valid URL starting with http:// or https://" }
  );

const optionalEmailSchema = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => {
    if (typeof val !== "string") return null;
    const trimmed = val.trim();
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine(
    (val) => val === null || z.string().email().safeParse(val).success,
    { message: "Must be a valid email address" }
  );

const optionalPhoneSchema = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => {
    if (typeof val !== "string") return null;
    const trimmed = val.trim();
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine((val) => val === null || val.length <= 30, {
    message: "Phone number is too long",
  });

export const teamCreateSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(80),
  role: z.string().trim().min(2, "Role is required").max(100),
  bio: z.string().trim().min(10, "Bio must be at least 10 characters").max(1000),
  photoUrl: mediaUrlSchema,
  phone: optionalPhoneSchema.optional(),
  email: optionalEmailSchema.optional(),
  tiktokUrl: optionalUrlSchema.optional(),
  portfolioUrl: optionalUrlSchema.optional(),
  telegramUrl: optionalUrlSchema.optional(),
  linkedinUrl: optionalUrlSchema.optional(),
  instagramUrl: optionalUrlSchema.optional(),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export const teamUpdateSchema = teamCreateSchema.partial();

export const teamReorderSchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
});

export type TeamCreateInput = z.infer<typeof teamCreateSchema>;
export type TeamUpdateInput = z.infer<typeof teamUpdateSchema>;
