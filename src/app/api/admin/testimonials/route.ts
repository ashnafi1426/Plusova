import type { NextRequest } from "next/server";
import { ok, fail, zodFail } from "@/lib/api-response";
import { requireAuth } from "@/lib/auth";
import { revalidatePublicSite } from "@/lib/revalidate";
import { createTestimonial, listAdminTestimonials } from "@/server/testimonials";
import { testimonialCreateSchema } from "@/validation/testimonial";

export async function GET() {
  const authResult = await requireAuth();
  if (!authResult.authorized) {
    return fail(authResult.message, authResult.status);
  }

  const testimonials = await listAdminTestimonials();
  return ok(testimonials);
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

  const parsed = testimonialCreateSchema.safeParse(body);
  if (!parsed.success) {
    return zodFail(parsed.error);
  }

  const testimonial = await createTestimonial(parsed.data);
  revalidatePublicSite();
  return ok(testimonial, 201);
}
