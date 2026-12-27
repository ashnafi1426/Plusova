import type { NextRequest } from "next/server";
import { z } from "zod";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { ALLOWED_UPLOAD_FOLDERS } from "@/lib/constants";
import { isCloudinaryConfigured, signUploadParams } from "@/lib/cloudinary";

const signUploadSchema = z.object({
  folder: z.enum(ALLOWED_UPLOAD_FOLDERS),
  resourceType: z.enum(["image", "video"]),
});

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

  const parsed = signUploadSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  if (!isCloudinaryConfigured()) {
    return ok({
      mode: "local" as const,
      folder: parsed.data.folder,
      resourceType: parsed.data.resourceType,
    });
  }

  const payload = signUploadParams(parsed.data.folder, parsed.data.resourceType);
  return ok({
    mode: "cloudinary" as const,
    ...payload,
  });
}
