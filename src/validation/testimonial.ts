import { z } from "zod";

const optionalMediaUrl = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => {
    if (typeof val !== "string") return null;
    const trimmed = val.trim();
    return trimmed.length > 0 ? trimmed : null;
  })
  .refine(
    (val) =>
      val === null ||
      val.startsWith("/") ||
      val.startsWith("https://") ||
      val.startsWith("http://"),
    {
      message: "Must be a valid URL or path starting with / or http",
    }
  );

export const testimonialCreateSchema = z.object({
  quote: z.string().trim().min(3, "Quote must be at least 3 characters").max(800),
  personName: z.string().trim().min(2, "Person name is required").max(80),
  role: z.string().trim().min(1, "Role is required").max(80),
  businessName: z.string().trim().min(1, "Business name is required").max(100),
  photoUrl: optionalMediaUrl.optional(),
  videoUrl: optionalMediaUrl.optional(),
  projectId: z.string().trim().min(1).nullable().optional(),
  isPublished: z.boolean().default(false),
  sortOrder: z.number().int().min(0).default(0),
});

export const testimonialUpdateSchema = testimonialCreateSchema.partial();

export const testimonialReorderSchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
});

export type TestimonialCreateInput = z.infer<typeof testimonialCreateSchema>;
export type TestimonialUpdateInput = z.infer<typeof testimonialUpdateSchema>;
