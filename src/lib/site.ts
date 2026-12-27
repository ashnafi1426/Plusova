import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { SiteSettings } from "@prisma/client";
import type { OpeningHour, ProofStat } from "@/types";

export const DEFAULT_PROOF_STATS: ProofStat[] = [
  { label: "Brands Elevated", value: "50", suffix: "+" },
  { label: "Videos Produced", value: "200", suffix: "+" },
  { label: "Views Generated", value: "5", suffix: "M+" },
  { label: "Years of Excellence", value: "3", suffix: "+" },
];

export const DEFAULT_OPENING_HOURS: OpeningHour[] = [
  { days: "Monday - Friday", hours: "8:30 AM - 6:00 PM" },
  { days: "Saturday", hours: "9:00 AM - 2:00 PM" },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  id: "singleton",
  companyName: "Key Digital Marketing",
  tagline: "Give Ethiopian businesses world-class content and digital presence.",
  aboutShort:
    "KEY Digital Marketing was built with one vision: give Ethiopian businesses the same world-class content and digital presence that global brands enjoy.",
  phonePrimary: "0939 052 226",
  phoneSecondary: "0906 451 506",
  email: "hello@keydigital.et",
  whatsappNumber: "+251939052226",
  telegramHandle: "@keydigitalmarking",
  address: "Addis Ababa / Kombolcha, Ethiopia",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.556!2d38.789!3d8.997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTknNDkuMiJOIDM4wrA0NycyMC40IkU!5e0!3m2!1sen!2set!4v1700000000000",
  openingHours: DEFAULT_OPENING_HOURS as unknown as SiteSettings["openingHours"],
  facebookUrl: "https://facebook.com/keydigitalmarking",
  tiktokUrl: "https://www.tiktok.com/@keydigitalmarking",
  instagramUrl: "https://instagram.com/keydigitalmarking",
  defaultOgImageUrl: "/uploads/site/default-og.jpg",
  aboutImageUrl: "/uploads/site/about-studio.jpg",
  proofStats: DEFAULT_PROOF_STATS as unknown as SiteSettings["proofStats"],
  createdAt: new Date(),
  updatedAt: new Date(),
};

const getCachedSiteSettings = unstable_cache(
  async (): Promise<SiteSettings> => {
    const row = await prisma.siteSettings
      .findUnique({ where: { id: "singleton" } })
      .catch(() => null);
    return row ?? DEFAULT_SETTINGS;
  },
  ["site-settings"],
  { tags: ["settings"], revalidate: 3600 }
);

export async function getSiteSettings(): Promise<SiteSettings> {
  if (process.env.NODE_ENV === "development") {
    const row = await prisma.siteSettings
      .findUnique({ where: { id: "singleton" } })
      .catch(() => null);
    return row ?? DEFAULT_SETTINGS;
  }
  return getCachedSiteSettings();
}
