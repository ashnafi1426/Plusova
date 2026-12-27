import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import { createProject, listAdminProjects } from "@/server/projects";
import { projectCreateSchema } from "@/validation/project";

export async function GET() {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const projects = await listAdminProjects();
  return ok(projects);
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

  const parsed = projectCreateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  try {
    const project = await createProject(parsed.data);
    revalidatePublicSite("projects");
    return ok(project, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create project";
    return fail(message, 400);
  }
}
