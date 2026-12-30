import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { TeamCreateInput, TeamUpdateInput } from "@/validation/team";

export const listPublicTeamMembers = unstable_cache(
  async () => {
    return prisma.teamMember.findMany({
      where: { isPublished: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  },
  ["public-team-list"],
  { revalidate: 3600, tags: ["team"] }
);

export async function listAdminTeamMembers() {
  return prisma.teamMember.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
  });
}

export async function getAdminTeamMember(id: string) {
  return prisma.teamMember.findUnique({ where: { id } });
}

export async function createTeamMember(input: TeamCreateInput) {
  return prisma.teamMember.create({
    data: {
      name: input.name,
      role: input.role,
      bio: input.bio,
      photoUrl: input.photoUrl,
      phone: input.phone ?? null,
      email: input.email ?? null,
      tiktokUrl: input.tiktokUrl ?? null,
      portfolioUrl: input.portfolioUrl ?? null,
      telegramUrl: input.telegramUrl ?? null,
      linkedinUrl: input.linkedinUrl ?? null,
      instagramUrl: input.instagramUrl ?? null,
      sortOrder: input.sortOrder,
      isPublished: input.isPublished,
    },
  });
}

export async function updateTeamMember(id: string, input: TeamUpdateInput) {
  const existing = await prisma.teamMember.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return null;

  return prisma.teamMember.update({
    where: { id },
    data: {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.role !== undefined ? { role: input.role } : {}),
      ...(input.bio !== undefined ? { bio: input.bio } : {}),
      ...(input.photoUrl !== undefined ? { photoUrl: input.photoUrl } : {}),
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      ...(input.email !== undefined ? { email: input.email } : {}),
      ...(input.tiktokUrl !== undefined ? { tiktokUrl: input.tiktokUrl } : {}),
      ...(input.portfolioUrl !== undefined ? { portfolioUrl: input.portfolioUrl } : {}),
      ...(input.telegramUrl !== undefined ? { telegramUrl: input.telegramUrl } : {}),
      ...(input.linkedinUrl !== undefined ? { linkedinUrl: input.linkedinUrl } : {}),
      ...(input.instagramUrl !== undefined ? { instagramUrl: input.instagramUrl } : {}),
      ...(input.sortOrder !== undefined ? { sortOrder: input.sortOrder } : {}),
      ...(input.isPublished !== undefined ? { isPublished: input.isPublished } : {}),
    },
  });
}

export async function deleteTeamMember(id: string): Promise<boolean> {
  const existing = await prisma.teamMember.findUnique({ where: { id }, select: { id: true } });
  if (!existing) return false;

  await prisma.teamMember.delete({ where: { id } });
  return true;
}

export async function reorderTeamMembers(ids: string[]): Promise<void> {
  await prisma.$transaction(
    ids.map((id, index) =>
      prisma.teamMember.update({
        where: { id },
        data: { sortOrder: index + 1 },
      })
    )
  );
}
