import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import { deleteService, getAdminService, updateService } from "@/server/services";
import { serviceUpdateSchema } from "@/validation/service";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const { id } = await context.params;
  const service = await getAdminService(id);
  if (!service) {
    return fail("Service not found", 404);
  }
  return ok(service);
}

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

  const parsed = serviceUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const { id } = await context.params;
  try {
    const updated = await updateService(id, parsed.data);
    if (!updated) {
      return fail("Service not found", 404);
    }

    revalidatePublicSite("services");
    return ok(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update service";
    return fail(message, 500);
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const { id } = await context.params;
  const deleted = await deleteService(id);
  if (!deleted) {
    return fail("Service not found", 404);
  }

  revalidatePublicSite("services");
  return ok({ deleted: true });
}
