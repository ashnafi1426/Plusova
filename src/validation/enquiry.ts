import { z } from "zod";
import { BUDGET_RANGES } from "@/lib/constants";

const ETHIOPIAN_PHONE_REGEX = /^(?:\+?251|0)(?:9|7)\d{8}$/;

export function normalizeEthiopianPhone(raw: string): string {
  const compact = raw.replace(/[\s\-()]/g, "");
  if (compact.startsWith("+251")) {
    return compact;
  }
  if (compact.startsWith("251")) {
    return `+${compact}`;
  }
  if (compact.startsWith("0")) {
    return `+251${compact.slice(1)}`;
  }
  return compact;
}

export const enquiryCreateSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name must be 80 characters or fewer"),
  phone: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s\-()]/g, ""))
    .refine((val) => ETHIOPIAN_PHONE_REGEX.test(val), {
      message: "Enter a valid Ethiopian phone number (e.g. 09xxxxxxxx, 07xxxxxxxx, or +2519xxxxxxxx)",
    })
    .transform(normalizeEthiopianPhone),
  email: z
    .string()
    .trim()
    .email("Enter a valid email address")
    .optional()
    .or(z.literal("").transform(() => undefined)),
  serviceId: z
    .string()
    .trim()
    .min(1)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  budgetRange: z
    .enum(BUDGET_RANGES)
    .optional()
    .or(z.literal("").transform(() => undefined)),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(1500, "Message must be 1500 characters or fewer"),
  sourcePage: z.string().trim().min(1).max(200).default("/contact"),
  turnstileToken: z.string().trim().min(1, "Verification token is required"),
  website: z
    .string()
    .max(0, "Invalid submission")
    .optional()
    .default(""),
});

export const enquiryUpdateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "WON", "LOST"]).optional(),
  notes: z.string().trim().max(3000).nullable().optional(),
});

export type EnquiryCreateInput = z.infer<typeof enquiryCreateSchema>;
export type EnquiryUpdateInput = z.infer<typeof enquiryUpdateSchema>;
