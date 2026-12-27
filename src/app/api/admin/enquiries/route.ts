import type { NextRequest } from "next/server";
import type { EnquiryStatus } from "@prisma/client";
import { z } from "zod";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { listEnquiries } from "@/server/enquiries";

const querySchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "WON", "LOST"]).optional(),
  search: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export async function GET(req: NextRequest) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const params = Object.fromEntries(req.nextUrl.searchParams.entries());
  const parsed = querySchema.safeParse(params);
  if (!parsed.success) {
    return zodFail(parsed.error, "Invalid query parameters");
  }

  const result = await listEnquiries({
    status: parsed.data.status as EnquiryStatus | undefined,
    search: parsed.data.search,
    page: parsed.data.page,
    pageSize: parsed.data.pageSize,
  });

  return ok(result);
}
