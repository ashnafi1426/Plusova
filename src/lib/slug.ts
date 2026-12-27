import { prisma } from "@/lib/prisma";

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export type SlugModel = "project" | "service";

export async function ensureUniqueSlug(
  model: SlugModel,
  baseSlug: string,
  excludeId?: string
): Promise<string> {
  const cleanBase = slugify(baseSlug) || "item";
  let candidate = cleanBase;
  let counter = 2;

  while (true) {
    const existing =
      model === "project"
        ? await prisma.project.findUnique({
            where: { slug: candidate },
            select: { id: true },
          })
        : await prisma.service.findUnique({
            where: { slug: candidate },
            select: { id: true },
          });

    if (!existing || existing.id === excludeId) {
      return candidate;
    }

    candidate = `${cleanBase}-${counter}`;
    counter += 1;
  }
}
