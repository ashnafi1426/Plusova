import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import { createService, listAdminServices } from "@/server/services";
import { serviceCreateSchema } from "@/validation/service";

export async function GET() {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const services = await listAdminServices();
  return ok(services);
}

export async function POST(req: NextRequest) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid JSON request body", 400);
  }

  const parsed = serviceCreateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const service = await createService(parsed.data);
  revalidatePublicSite("services");
  return ok(service, 201);
}
