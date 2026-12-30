import { z } from "zod";
import { MAX_PROJECT_RESULTS } from "@/lib/constants";

const mediaUrlSchema = z
  .string()
  .trim()
  .min(1, "URL is required")
  .max(500)
  .refine((val) => val.startsWith("/") || val.startsWith("https://") || val.startsWith("http://"), {
    message: "Must be an absolute URL or root-relative path",
  });

export const projectResultSchema = z.object({
  label: z.string().trim().min(1, "Result label is required").max(80),
  value: z.string().trim().min(1, "Result value is required").max(40),
  sortOrder: z.number().int().min(0).optional(),
});

const projectFieldsSchema = z.object({
  slug: z.string().trim().min(2).max(120).optional(),
  title: z.string().trim().min(3, "Title must be at least 3 characters").max(140),
  clientName: z.string().trim().min(2, "Client name is required").max(100),
  industry: z.enum([
    "BEAUTY",
    "PHONES_ELECTRONICS",
    "TRAVEL",
    "FOOD",
    "RETAIL",
    "OTHER",
  ]),
  summary: z.string().trim().min(3, "Summary must be at least 3 characters").max(500),
  problem: z.string().trim().min(3, "Problem description must be at least 3 characters").max(2000),
  solution: z.string().trim().min(3, "Solution description must be at least 3 characters").max(2000),
  videoUrl: mediaUrlSchema.nullable().optional(),
  videoPublicId: z.string().trim().max(255).nullable().optional(),
  posterUrl: mediaUrlSchema,
  galleryUrls: z.array(mediaUrlSchema).max(12),
  clientQuote: z.string().trim().max(600).nullable().optional(),
  clientPermission: z.boolean(),
  isPublished: z.boolean(),
  isFeatured: z.boolean(),
  sortOrder: z.number().int().min(0),
  serviceIds: z.array(z.string().min(1)).max(10),
  results: z
    .array(projectResultSchema)
    .max(MAX_PROJECT_RESULTS, `A project can have at most ${MAX_PROJECT_RESULTS} results`),
});

export const projectCreateSchema = projectFieldsSchema
  .extend({
    galleryUrls: projectFieldsSchema.shape.galleryUrls.default([]),
    clientPermission: z.boolean().default(false),
    isPublished: z.boolean().default(false),
    isFeatured: z.boolean().default(false),
    sortOrder: z.number().int().min(0).default(0),
    serviceIds: projectFieldsSchema.shape.serviceIds.default([]),
    results: projectFieldsSchema.shape.results.default([]),
  })
  .refine((data) => !(data.isPublished && !data.clientPermission), {
    message: "A project cannot be published without client permission",
    path: ["isPublished"],
  });

export const projectUpdateSchema = projectFieldsSchema.partial().refine(
  (data) => !(data.isPublished === true && data.clientPermission === false),
  {
    message: "A project cannot be published without client permission",
    path: ["isPublished"],
  }
);

export const projectReorderSchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
});

export type ProjectCreateInput = z.infer<typeof projectCreateSchema>;
export type ProjectUpdateInput = z.infer<typeof projectUpdateSchema>;
