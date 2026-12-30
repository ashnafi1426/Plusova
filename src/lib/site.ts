import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import type { SiteSettings } from "@prisma/client";
import type { OpeningHour, ProofStat } from "@/types";

export const DEFAULT_PROOF_STATS: ProofStat[] = [
  { label: "TikTok Followers", value: "37", suffix: "K+" },
  { label: "TikTok Likes", value: "221", suffix: "K+" },
  { label: "Telegram Subscribers", value: "1.2", suffix: "K+" },
  { label: "YouTube Subscribers", value: "1", suffix: "K+" },
];

export const DEFAULT_OPENING_HOURS: OpeningHour[] = [
  { days: "Monday - Friday", hours: "8:30 AM - 6:00 PM" },
  { days: "Saturday", hours: "9:00 AM - 2:00 PM" },
];

export const DEFAULT_SETTINGS: SiteSettings = {
  id: "singleton",
  companyName: "Plusova Media Solution",
  tagline: "We grow your business with websites, branding and digital marketing.",
  aboutShort:
    "Plusova Media Solution is a media company in Addis Ababa that helps Ethiopian businesses reach more customers by building their websites, crafting their brands, and growing their social media.",
  phonePrimary: "0969 90 90 69",
  phoneSecondary: "0969 90 90 70",
  email: "plusovamedia@gmail.com",
  whatsappNumber: "+251969909069",
  telegramHandle: "@plusova",
  address: "Addis Ababa, Ethiopia",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.556!2d38.789!3d8.997!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOMKwNTknNDkuMiJOIDM4wrA0NycyMC40IkU!5e0!3m2!1sen!2set!4v1700000000000",
  openingHours: DEFAULT_OPENING_HOURS as unknown as SiteSettings["openingHours"],
  facebookUrl: "https://www.youtube.com/c/plusovamediasolution",
  tiktokUrl: "https://www.tiktok.com/@plusovamedia",
  instagramUrl: "https://www.instagram.com/plusova_media/",
  defaultOgImageUrl: "/uploads/site/default-og.jpg",
  aboutImageUrl: "/brand/plusova-yt-banner.jpg",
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
