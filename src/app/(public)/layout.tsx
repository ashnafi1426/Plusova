import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/site";
import { listPublicServices } from "@/server/services";
import { PublicShell, type PublicShellSettings } from "@/components/layout/PublicShell";

const FALLBACK_SETTINGS: PublicShellSettings = {
  companyName: "Plusova Media Solution",
  aboutShort:
    "Plusova Media Solution is a media company in Addis Ababa that helps Ethiopian businesses reach more customers by building their websites and marketing their brands.",
  phonePrimary: "0969 90 90 69",
  phoneSecondary: "0969 90 90 70",
  email: "plusovamedia@gmail.com",
  whatsappNumber: "+251969909069",
  telegramHandle: "@plusova",
  address: "Addis Ababa, Ethiopia",
  facebookUrl: "https://www.youtube.com/c/plusovamediasolution",
  tiktokUrl: "https://www.tiktok.com/@plusovamedia",
  instagramUrl: "https://www.instagram.com/plusova_media/",
};

export default async function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const [dbSettings, services] = await Promise.all([
    getSiteSettings().catch(() => null),
    listPublicServices().catch(() => []),
  ]);

  const settings: PublicShellSettings = dbSettings
    ? {
        companyName: dbSettings.companyName,
        aboutShort: dbSettings.aboutShort,
        phonePrimary: dbSettings.phonePrimary,
        phoneSecondary: dbSettings.phoneSecondary,
        email: dbSettings.email,
        whatsappNumber: dbSettings.whatsappNumber,
        telegramHandle: dbSettings.telegramHandle,
        address: dbSettings.address,
        facebookUrl: dbSettings.facebookUrl,
        tiktokUrl: dbSettings.tiktokUrl,
        instagramUrl: dbSettings.instagramUrl,
      }
    : FALLBACK_SETTINGS;

  return (
    <PublicShell
      settings={settings}
      services={services.map((s) => ({ slug: s.slug, name: s.name }))}
    >
      {children}
    </PublicShell>
  );
}
