import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import { getSettings, updateSettings } from "@/server/settings";
import { settingsUpdateSchema } from "@/validation/settings";

export async function GET() {
  const authResult = await requireAuth("OWNER");
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const settings = await getSettings();
  return ok(settings);
}

export async function PATCH(req: NextRequest) {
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

  const parsed = settingsUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const updated = await updateSettings(parsed.data);
  revalidatePublicSite("settings");
  return ok(updated);
}
