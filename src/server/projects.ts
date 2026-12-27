import { unstable_cache } from "next/cache";
import type { Industry, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { deleteAsset } from "@/lib/cloudinary";
import { ensureUniqueSlug } from "@/lib/slug";
import { MAX_PROJECT_RESULTS } from "@/lib/constants";
import type { ProjectCreateInput, ProjectUpdateInput } from "@/validation/project";

export interface ListPublicProjectsOptions {
  industry?: Industry;
  serviceSlug?: string;
  featuredOnly?: boolean;
  limit?: number;
  cursor?: string;
}

const publicProjectInclude = {
  results: { orderBy: { sortOrder: "asc" as const } },
  services: {
    include: {
      service: {
        select: { id: true, slug: true, name: true },
      },
    },
  },
} satisfies Prisma.ProjectInclude;

async function queryPublicProjects(options: ListPublicProjectsOptions = {}) {
  const { industry, serviceSlug, featuredOnly, limit = 12, cursor } = options;

  const where: Prisma.ProjectWhereInput = {
    isPublished: true,
    clientPermission: true,
    ...(industry ? { industry } : {}),
    ...(featuredOnly ? { isFeatured: true } : {}),
    ...(serviceSlug
      ? {
          services: {
            some: {
              service: {
                slug: serviceSlug,
                isPublished: true,
              },
            },
          },
        }
      : {}),
  };

  return prisma.project.findMany({
    where,
    include: publicProjectInclude,
    orderBy: [{ sortOrder: "asc" }, { publishedAt: "desc" }, { createdAt: "desc" }],
    take: limit,
    ...(cursor ? { skip: 1, cursor: { id: cursor } } : {}),
  });
}

export async function listPublicProjects(options: ListPublicProjectsOptions = {}) {
  if (options.cursor) {
    return queryPublicProjects(options);
  }

  const key = JSON.stringify({
    industry: options.industry ?? null,
    serviceSlug: options.serviceSlug ?? null,
    featuredOnly: options.featuredOnly ?? false,
    limit: options.limit ?? 12,
  });

  return unstable_cache(() => queryPublicProjects(options), ["public-projects", key], {
    revalidate: 3600,
    tags: ["projects"],
  })();
}

export async function getPublicProjectBySlug(slug: string) {
  const project = await prisma.project.findFirst({
    where: {
      slug,
      isPublished: true,
      clientPermission: true,
    },
    include: {
      ...publicProjectInclude,
      testimonials: {
        where: { isPublished: true },
        orderBy: { sortOrder: "asc" },
      },
    },
  });

  if (!project) {
    return null;
  }

  const nextProject =
    (await prisma.project.findFirst({
      where: {
        isPublished: true,
        clientPermission: true,
        id: { not: project.id },
        sortOrder: { gt: project.sortOrder },
      },
      orderBy: { sortOrder: "asc" },
      select: { id: true, slug: true, title: true, posterUrl: true, clientName: true },
    })) ??
    (await prisma.project.findFirst({
      where: {
        isPublished: true,
        clientPermission: true,
        id: { not: project.id },
      },
      orderBy: { sortOrder: "asc" },
      select: { id: true, slug: true, title: true, posterUrl: true, clientName: true },
    }));

  return { project, nextProject };
}

export async function listAdminProjects() {
  return prisma.project.findMany({
    include: publicProjectInclude,
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
}

export async function getAdminProject(id: string) {
  return prisma.project.findUnique({
    where: { id },
    include: publicProjectInclude,
  });
}

export async function createProject(input: ProjectCreateInput) {
  if (input.isPublished && !input.clientPermission) {
    throw new Error("Cannot publish a project without client permission");
  }
  if (input.results.length > MAX_PROJECT_RESULTS) {
    throw new Error(`A project can have at most ${MAX_PROJECT_RESULTS} results`);
  }

  const slug = await ensureUniqueSlug("project", input.slug ?? input.title);

  return prisma.project.create({
    data: {
      slug,
      title: input.title,
      clientName: input.clientName,
      industry: input.industry,
      summary: input.summary,
      problem: input.problem,
      solution: input.solution,
      videoUrl: input.videoUrl ?? null,
      videoPublicId: input.videoPublicId ?? null,
      posterUrl: input.posterUrl,
      galleryUrls: input.galleryUrls,
      clientQuote: input.clientQuote ?? null,
      clientPermission: input.clientPermission,
      isPublished: input.isPublished,
      isFeatured: input.isFeatured,
      sortOrder: input.sortOrder,
      publishedAt: input.isPublished ? new Date() : null,
      results: {
        create: input.results.map((r, idx) => ({
          label: r.label,
          value: r.value,
          sortOrder: r.sortOrder ?? idx,
        })),
      },
      services: {
        create: input.serviceIds.map((serviceId) => ({ serviceId })),
      },
    },
    include: publicProjectInclude,
  });
}

export async function updateProject(id: string, input: ProjectUpdateInput) {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: {
      id: true,
      clientPermission: true,
      isPublished: true,
      publishedAt: true,
      videoPublicId: true,
    },
  });

  if (!existing) {
    return null;
  }

  const nextPermission = input.clientPermission ?? existing.clientPermission;
  const nextPublished = input.isPublished ?? existing.isPublished;
  if (nextPublished && !nextPermission) {
    throw new Error("Cannot publish a project without client permission");
  }

  if (input.results && input.results.length > MAX_PROJECT_RESULTS) {
    throw new Error(`A project can have at most ${MAX_PROJECT_RESULTS} results`);
  }

  const slug = input.slug ? await ensureUniqueSlug("project", input.slug, id) : undefined;

  const updated = await prisma.$transaction(async (tx) => {
    if (input.results) {
      await tx.projectResult.deleteMany({ where: { projectId: id } });
    }
    if (input.serviceIds) {
      await tx.projectService.deleteMany({ where: { projectId: id } });
    }

    return tx.project.update({
      where: { id },
      data: {
        ...(slug ? { slug } : {}),
        ...(input.title !== undefined ? { title: input.title } : {}),
        ...(input.clientName !== undefined ? { clientName: input.clientName } : {}),
        ...(input.industry !== undefined ? { industry: input.industry } : {}),
        ...(input.summary !== undefined ? { summary: input.summary } : {}),
        ...(input.problem !== undefined ? { problem: input.problem } : {}),
        ...(input.solution !== undefined ? { solution: input.solution } : {}),
        ...(input.videoUrl !== undefined ? { videoUrl: input.videoUrl } : {}),
        ...(input.videoPublicId !== undefined ? { videoPublicId: input.videoPublicId } : {}),
        ...(input.posterUrl !== undefined ? { posterUrl: input.posterUrl } : {}),
        ...(input.galleryUrls !== undefined ? { galleryUrls: input.galleryUrls } : {}),
        ...(input.clientQuote !== undefined ? { clientQuote: input.clientQuote } : {}),
        ...(input.clientPermission !== undefined
          ? { clientPermission: input.clientPermission }
          : {}),
        ...(input.isPublished !== undefined ? { isPublished: input.isPublished } : {}),
        ...(input.isFeatured !== undefined ? { isFeatured: input.isFeatured } : {}),
        ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}),
        ...(input.isPublished && !existing.publishedAt ? { publishedAt: new Date() } : {}),
        ...(input.results
          ? {
              results: {
                create: input.results.map((r, idx) => ({
                  label: r.label,
                  value: r.value,
                  sortOrder: r.sortOrder ?? idx,
                })),
              },
            }
          : {}),
        ...(input.serviceIds
          ? {
              services: {
                create: input.serviceIds.map((serviceId) => ({ serviceId })),
              },
            }
          : {}),
      },
      include: publicProjectInclude,
    });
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

export async function deleteProject(id: string): Promise<boolean> {
  const existing = await prisma.project.findUnique({
    where: { id },
    select: { id: true, videoPublicId: true },
  });

  if (!existing) {
    return false;
  }

  await prisma.project.delete({ where: { id } });
  if (existing.videoPublicId) {
    await deleteAsset(existing.videoPublicId, "video");
  }
  return true;
}

export async function reorderProjects(ids: string[]): Promise<void> {
  await prisma.$transaction(
    ids.map((id, index) =>
      prisma.project.update({
        where: { id },
        data: { sortOrder: index + 1 },
      })
    )
  );
}
