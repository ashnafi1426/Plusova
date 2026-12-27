import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { deactivateUser, updateUser } from "@/server/users";
import { userUpdateSchema } from "@/validation/user";

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth("OWNER");
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid JSON request body", 400);
  }

  const parsed = userUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const { id } = await context.params;
  try {
    const updated = await updateUser(id, parsed.data);
    if (!updated) {
      return fail("User not found", 404);
    }
    return ok(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update user";
    return fail(message, 400);
  }
}

export async function DELETE(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth("OWNER");
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const { id } = await context.params;
  try {
    const deactivated = await deactivateUser(id);
    if (!deactivated) {
      return fail("User not found", 404);
    }
    return ok(deactivated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to deactivate user";
    return fail(message, 400);
  }
}
