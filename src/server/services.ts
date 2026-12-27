import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { deleteAsset } from "@/lib/cloudinary";
import { ensureUniqueSlug } from "@/lib/slug";
import type { ServiceCreateInput, ServiceUpdateInput } from "@/validation/service";

export const listPublicServices = unstable_cache(
  async () => {
    return prisma.service.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  },
  ["public-services-list"],
  { revalidate: 3600, tags: ["services"] }
);

export async function getPublicServiceBySlug(slug: string) {
  return prisma.service.findFirst({
    where: { slug, isPublished: true },
    include: {
      projects: {
        where: {
          project: {
            isPublished: true,
            clientPermission: true,
          },
        },
        include: {
          project: {
            include: {
              results: { orderBy: { sortOrder: "asc" } },
            },
          },
        },
      },
    },
  });
}

export async function listAdminServices() {
  return prisma.service.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

export async function getAdminService(id: string) {
  return prisma.service.findUnique({ where: { id } });
}

export async function createService(input: ServiceCreateInput) {
  const slug = await ensureUniqueSlug("service", input.slug ?? input.name);

  return prisma.service.create({
    data: {
      slug,
      name: input.name,
      shortDescription: input.shortDescription,
      description: input.description,
      includedItems: input.includedItems,
      audience: input.audience,
      startingPrice: input.startingPrice ?? null,
      iconName: input.iconName,
      imageUrl: input.imageUrl ?? null,
      videoUrl: input.videoUrl ?? null,
      videoPublicId: input.videoPublicId ?? null,
      faq: input.faq,
      sortOrder: input.sortOrder,
      isPublished: input.isPublished,
    },
  });
}

export async function updateService(id: string, input: ServiceUpdateInput) {
  const existing = await prisma.service.findUnique({
    where: { id },
    select: { id: true, videoPublicId: true },
  });
  if (!existing) return null;

  const slug = input.slug ? await ensureUniqueSlug("service", input.slug, id) : undefined;

  const updated = await prisma.service.update({
    where: { id },
    data: {
      ...(slug ? { slug } : {}),
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.shortDescription !== undefined
        ? { shortDescription: input.shortDescription }
        : {}),
      ...(input.description !== undefined ? { description: input.description } : {}),
      ...(input.includedItems !== undefined ? { includedItems: input.includedItems } : {}),
      ...(input.audience !== undefined ? { audience: input.audience } : {}),
      ...(input.startingPrice !== undefined ? { startingPrice: input.startingPrice } : {}),
      ...(input.iconName !== undefined ? { iconName: input.iconName } : {}),
      ...(input.imageUrl !== undefined ? { imageUrl: input.imageUrl } : {}),
      ...(input.videoUrl !== undefined ? { videoUrl: input.videoUrl } : {}),
      ...(input.videoPublicId !== undefined ? { videoPublicId: input.videoPublicId } : {}),
      ...(input.faq !== undefined ? { faq: input.faq } : {}),
      ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}),
      ...(input.isPublished !== undefined ? { isPublished: input.isPublished } : {}),
    },
  });

  if (
    input.videoPublicId !== undefined &&
    existing.videoPublicId &&
    input.videoPublicId !== existing.videoPublicId
  ) {
    await deleteAsset(existing.videoPublicId, "video");
  }

  return updated;
}

export async function deleteService(id: string): Promise<boolean> {
  const existing = await prisma.service.findUnique({
    where: { id },
    select: { id: true, videoPublicId: true },
  });
  if (!existing) return false;

  await prisma.service.delete({ where: { id } });
  if (existing.videoPublicId) {
    await deleteAsset(existing.videoPublicId, "video");
  }
  return true;
}

export async function reorderServices(ids: string[]): Promise<void> {
  await prisma.$transaction(
    ids.map((id, index) =>
      prisma.service.update({
        where: { id },
        data: { sortOrder: index + 1 },
      })
    )
  );
}
