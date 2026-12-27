import type { ReactNode } from "react";
import { getSiteSettings } from "@/lib/site";
import { listPublicServices } from "@/server/services";
import { PublicShell, type PublicShellSettings } from "@/components/layout/PublicShell";

const FALLBACK_SETTINGS: PublicShellSettings = {
  companyName: "Key Digital Marketing",
  aboutShort:
    "We help ambitious businesses in Ethiopia turn attention into bookings, foot traffic, and measurable sales.",
  phonePrimary: "0939 05 22 26",
  phoneSecondary: "0906 45 15 06",
  email: "hello@keydigital.et",
  whatsappNumber: "+251939052226",
  telegramHandle: "@keydigitalet",
  address: "Bole, Addis Ababa, Ethiopia",
  facebookUrl: "https://facebook.com/keydigitalet",
  tiktokUrl: "https://tiktok.com/@keydigitalet",
  instagramUrl: "https://instagram.com/keydigitalet",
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
