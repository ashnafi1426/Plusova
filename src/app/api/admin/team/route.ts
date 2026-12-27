import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import { createTeamMember, listAdminTeamMembers } from "@/server/team";
import { teamCreateSchema } from "@/validation/team";

export async function GET() {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const members = await listAdminTeamMembers();
  return ok(members);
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

  const parsed = teamCreateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const member = await createTeamMember(parsed.data);
  revalidatePublicSite();
  return ok(member, 201);
}
