import { NextResponse, type NextRequest } from "next/server";
import type { EnquiryStatus } from "@prisma/client";
import { z } from "zod";
import { fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { enquiriesToCsv } from "@/lib/csv";
import { exportEnquiries } from "@/server/enquiries";

const querySchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "WON", "LOST"]).optional(),
  search: z.string().trim().max(120).optional(),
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

  const rows = await exportEnquiries({
    status: parsed.data.status as EnquiryStatus | undefined,
    search: parsed.data.search,
  });

  const csv = enquiriesToCsv(rows);
  const filename = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;

  // The byte order mark makes Excel read Amharic text as UTF-8.
  return new NextResponse(`\uFEFF${csv}`, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
