import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { TestimonialCreateInput, TestimonialUpdateInput } from "@/validation/testimonial";

export const listPublicTestimonials = unstable_cache(
  async () => {
    return prisma.testimonial.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
    });
  },
  ["public-testimonials-list"],
  { revalidate: 3600, tags: ["testimonials"] }
);

export async function listAdminTestimonials() {
  return prisma.testimonial.findMany({
    include: {
      project: { select: { id: true, title: true, slug: true } },
    },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getAdminTestimonial(id: string) {
  return prisma.testimonial.findUnique({ where: { id } });
}

export async function createTestimonial(input: TestimonialCreateInput) {
  return prisma.testimonial.create({
    data: {
      quote: input.quote,
      personName: input.personName,
      role: input.role,
      businessName: input.businessName,
      photoUrl: input.photoUrl ?? null,
      videoUrl: input.videoUrl ?? null,
      projectId: input.projectId ?? null,
      isPublished: input.isPublished,
      sortOrder: input.sortOrder,
    },
  });
}

export async function updateTestimonial(id: string, input: TestimonialUpdateInput) {
  const existing = await prisma.testimonial.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return null;

  return prisma.testimonial.update({
    where: { id },
    data: {
      ...(input.quote !== undefined ? { quote: input.quote } : {}),
      ...(input.personName !== undefined ? { personName: input.personName } : {}),
      ...(input.role !== undefined ? { role: input.role } : {}),
      ...(input.businessName !== undefined ? { businessName: input.businessName } : {}),
      ...(input.photoUrl !== undefined ? { photoUrl: input.photoUrl } : {}),
      ...(input.videoUrl !== undefined ? { videoUrl: input.videoUrl } : {}),
      ...(input.projectId !== undefined ? { projectId: input.projectId } : {}),
      ...(input.isPublished !== undefined ? { isPublished: input.isPublished } : {}),
      ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}),
    },
  });
}

export async function deleteTestimonial(id: string): Promise<boolean> {
  const existing = await prisma.testimonial.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return false;

  await prisma.testimonial.delete({ where: { id } });
  return true;
}

export async function reorderTestimonials(ids: string[]): Promise<void> {
  await prisma.$transaction(
    ids.map((id, index) =>
      prisma.testimonial.update({
        where: { id },
        data: { sortOrder: index + 1 },
      })
    )
  );
}
