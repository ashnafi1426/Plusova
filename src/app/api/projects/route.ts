import type { NextRequest } from "next/server";
import type { Industry } from "@prisma/client";
import { z } from "zod";
import { ok, zodFail } from "@/lib/api-response";
import { listPublicProjects } from "@/server/projects";

const querySchema = z.object({
  industry: z
    .enum(["BEAUTY", "PHONES_ELECTRONICS", "TRAVEL", "FOOD", "RETAIL", "OTHER"])
    .optional(),
  service: z.string().trim().min(1).optional(),
  featured: z
    .enum(["true", "false"])
    .transform((v) => v === "true")
    .optional(),
  limit: z.coerce.number().int().min(1).max(50).default(12),
  cursor: z.string().trim().min(1).optional(),
});

export async function GET(req: NextRequest) {
  const params = Object.fromEntries(req.nextUrl.searchParams.entries());
  const parsed = querySchema.safeParse(params);
  if (!parsed.success) {
    return zodFail(parsed.error, "Invalid query parameters");
  }

  const projects = await listPublicProjects({
    industry: parsed.data.industry as Industry | undefined,
    serviceSlug: parsed.data.service,
    featuredOnly: parsed.data.featured,
    limit: parsed.data.limit,
    cursor: parsed.data.cursor,
  });

  const nextCursor =
    projects.length === parsed.data.limit ? projects[projects.length - 1]?.id ?? null : null;

  return ok({ projects, nextCursor });
}
