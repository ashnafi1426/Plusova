import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { deleteEnquiry, getEnquiry, updateEnquiry } from "@/server/enquiries";
import { enquiryUpdateSchema } from "@/validation/enquiry";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const { id } = await context.params;
  const enquiry = await getEnquiry(id);
  if (!enquiry) {
    return fail("Enquiry not found", 404);
  }
  return ok(enquiry);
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

  const parsed = enquiryUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const { id } = await context.params;
  const updated = await updateEnquiry(id, parsed.data);
  if (!updated) {
    return fail("Enquiry not found", 404);
  }
  return ok(updated);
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
  const deleted = await deleteEnquiry(id);
  if (!deleted) {
    return fail("Enquiry not found", 404);
  }
  return ok({ deleted: true });
}
