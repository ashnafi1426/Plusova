import { requirePageUser } from "@/lib/auth";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { SettingsForm } from "@/components/admin/SettingsForm";
import {
  DEFAULT_OPENING_HOURS,
  DEFAULT_PROOF_STATS,
  DEFAULT_SETTINGS,
  getSiteSettings,
} from "@/lib/site";
import type { OpeningHour, ProofStat } from "@/types";

export default async function AdminSettingsPage() {
  await requirePageUser("OWNER");

  const settings = (await getSiteSettings()) ?? DEFAULT_SETTINGS;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Site Settings"
        description="Update agency contact details, social links, map embed, and proof stats."
      />

      <SettingsForm
        initial={{
          companyName: settings.companyName,
          tagline: settings.tagline,
          aboutShort: settings.aboutShort,
          phonePrimary: settings.phonePrimary,
          phoneSecondary: settings.phoneSecondary,
          email: settings.email,
          whatsappNumber: settings.whatsappNumber,
          telegramHandle: settings.telegramHandle,
          address: settings.address,
          mapEmbedUrl: settings.mapEmbedUrl,
          openingHours: Array.isArray(settings.openingHours)
            ? (settings.openingHours as unknown as OpeningHour[])
            : DEFAULT_OPENING_HOURS,
          facebookUrl: settings.facebookUrl,
          tiktokUrl: settings.tiktokUrl,
          instagramUrl: settings.instagramUrl,
          defaultOgImageUrl: settings.defaultOgImageUrl,
          aboutImageUrl: settings.aboutImageUrl ?? settings.defaultOgImageUrl,
          proofStats: Array.isArray(settings.proofStats)
            ? (settings.proofStats as unknown as ProofStat[])
            : DEFAULT_PROOF_STATS,
        }}
      />
    </div>
  );
}