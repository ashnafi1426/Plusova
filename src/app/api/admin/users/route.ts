import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { createUser, listUsers } from "@/server/users";
import { userCreateSchema } from "@/validation/user";

export async function GET() {
  const authResult = await requireAuth("OWNER");
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const users = await listUsers();
  return ok(users);
}

export async function POST(req: NextRequest) {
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

  const parsed = userCreateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  try {
    const user = await createUser(parsed.data);
    return ok(user, 201);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to create user";
    return fail(message, 400);
  }
}
