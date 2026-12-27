import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import { deleteProject, getAdminProject, updateProject } from "@/server/projects";
import { projectUpdateSchema } from "@/validation/project";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const { id } = await context.params;
  const project = await getAdminProject(id);
  if (!project) {
    return fail("Project not found", 404);
  }
  return ok(project);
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

  const parsed = projectUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const { id } = await context.params;
  try {
    const updated = await updateProject(id, parsed.data);
    if (!updated) {
      return fail("Project not found", 404);
    }
    revalidatePublicSite("projects");
    return ok(updated);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to update project";
    return fail(message, 400);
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
  const deleted = await deleteProject(id);
  if (!deleted) {
    return fail("Project not found", 404);
  }

  revalidatePublicSite("projects");
  return ok({ deleted: true });
}
