import { Suspense } from "react";
import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero";
import { Section } from "@/components/ui/section";
import { ContactDetails } from "@/components/contact/ContactDetails";
import { ContactForm } from "@/components/contact/ContactForm";
import { MapEmbed } from "@/components/contact/MapEmbed";
import { Skeleton } from "@/components/ui/skeleton";
import { buildMetadata } from "@/lib/seo";
import { DEFAULT_OPENING_HOURS, getSiteSettings } from "@/lib/site";
import { listPublicServices } from "@/server/services";
import type { OpeningHour } from "@/types";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Start a Project",
  description:
    "Ready to elevate your brand? Tell us what you need and we'll craft a content strategy that turns scrollers into customers.",
  path: "/contact",
});

export default async function ContactPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    listPublicServices(),
  ]);

  const openingHours = Array.isArray(settings.openingHours)
    ? (settings.openingHours as unknown as OpeningHour[])
    : DEFAULT_OPENING_HOURS;

  const serviceOptions = services.map((s) => ({
    id: s.id,
    slug: s.slug,
    name: s.name,
  }));

  return (
    <>
      <ContactHero
        whatsappNumber={settings.whatsappNumber}
        telegramHandle={settings.telegramHandle}
        imageUrl="/brand/plusova-yt-avatar.jpg"
      />

      <Section variant="white" className="pb-16 sm:pb-20 lg:pb-[100px]">
        <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
          <div className="min-w-0 lg:col-span-5">
            <ContactDetails
              phonePrimary={settings.phonePrimary}
              phoneSecondary={settings.phoneSecondary}
              email={settings.email}
              whatsappNumber={settings.whatsappNumber}
              telegramHandle={settings.telegramHandle}
              address={settings.address}
              openingHours={openingHours}
              facebookUrl={settings.facebookUrl}
              tiktokUrl={settings.tiktokUrl}
              instagramUrl={settings.instagramUrl}
            />
          </div>

          <div id="contact-form" className="min-w-0 scroll-mt-24 lg:col-span-7 lg:row-span-2">
            <Suspense fallback={<Skeleton className="h-[540px] w-full" />}>
              <ContactForm services={serviceOptions} sourcePage="/contact" />
            </Suspense>
          </div>

          {/* After the form on phones, under the contact details on desktop */}
          <div className="min-w-0 lg:col-span-5">
            <MapEmbed
              embedUrl={settings.mapEmbedUrl}
              title={`${settings.companyName} office location`}
            />
          </div>
        </div>
      </Section>
    </>
  );
}
