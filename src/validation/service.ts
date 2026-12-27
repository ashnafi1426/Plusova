import { z } from "zod";

export const faqItemSchema = z.object({
  question: z.string().trim().min(3, "Question is required").max(200),
  answer: z.string().trim().min(3, "Answer is required").max(1000),
});

export const serviceCreateSchema = z.object({
  slug: z.string().trim().min(2).max(120).optional(),
  name: z.string().trim().min(2, "Service name is required").max(100),
  shortDescription: z.string().trim().min(10).max(260),
  description: z.string().trim().min(20).max(4000),
  includedItems: z.array(z.string().trim().min(2).max(200)).min(1).max(12),
  audience: z.string().trim().min(5).max(300),
  startingPrice: z.string().trim().max(80).nullable().optional(),
  iconName: z.string().trim().min(1).max(60),
  imageUrl: z.string().trim().max(500).nullable().optional(),
  videoUrl: z.string().trim().max(500).nullable().optional(),
  videoPublicId: z.string().trim().max(255).nullable().optional(),
  faq: z.array(faqItemSchema).max(10).default([]),
  sortOrder: z.number().int().min(0).default(0),
  isPublished: z.boolean().default(false),
});

export const serviceUpdateSchema = serviceCreateSchema.partial();

export const serviceReorderSchema = z.object({
  ids: z.array(z.string().min(1)).min(1),
});

export type ServiceCreateInput = z.infer<typeof serviceCreateSchema>;
export type ServiceUpdateInput = z.infer<typeof serviceUpdateSchema>;
