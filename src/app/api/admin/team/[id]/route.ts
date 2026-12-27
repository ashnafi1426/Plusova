import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import {
  deleteTeamMember,
  getAdminTeamMember,
  updateTeamMember,
} from "@/server/team";
import { teamUpdateSchema } from "@/validation/team";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const { id } = await context.params;
  const member = await getAdminTeamMember(id);
  if (!member) {
    return fail("Team member not found", 404);
  }
  return ok(member);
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

  const parsed = teamUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const { id } = await context.params;
  const updated = await updateTeamMember(id, parsed.data);
  if (!updated) {
    return fail("Team member not found", 404);
  }

  revalidatePublicSite();
  return ok(updated);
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
  const deleted = await deleteTeamMember(id);
  if (!deleted) {
    return fail("Team member not found", 404);
  }

  revalidatePublicSite();
  return ok({ deleted: true });
}
