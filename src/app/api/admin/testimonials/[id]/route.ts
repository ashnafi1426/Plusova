import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import {
  deleteTestimonial,
  getAdminTestimonial,
  updateTestimonial,
} from "@/server/testimonials";
import { testimonialUpdateSchema } from "@/validation/testimonial";

export async function GET(
  _req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const { id } = await context.params;
  const testimonial = await getAdminTestimonial(id);
  if (!testimonial) {
    return fail("Testimonial not found", 404);
  }
  return ok(testimonial);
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

  const parsed = testimonialUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const { id } = await context.params;
  const updated = await updateTestimonial(id, parsed.data);
  if (!updated) {
    return fail("Testimonial not found", 404);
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
  const deleted = await deleteTestimonial(id);
  if (!deleted) {
    return fail("Testimonial not found", 404);
  }

  revalidatePublicSite();
  return ok({ deleted: true });
}
