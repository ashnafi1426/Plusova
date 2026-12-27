import type { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { DEFAULT_SETTINGS } from "@/lib/site";
import type { SettingsUpdateInput } from "@/validation/settings";

export async function getSettings() {
  return prisma.siteSettings.findUnique({
    where: { id: "singleton" },
  });
}

export async function updateSettings(input: SettingsUpdateInput) {
  return prisma.siteSettings.upsert({
    where: { id: "singleton" },
    update: input,
    create: { ...DEFAULT_SETTINGS, ...input } as Prisma.SiteSettingsCreateInput,
  });
}
