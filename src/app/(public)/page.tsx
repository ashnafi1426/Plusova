import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ProofStrip } from "@/components/home/ProofStrip";
import { ServicesPreview } from "@/components/home/ServicesPreview";
import { FeaturedWork } from "@/components/home/FeaturedWork";
import { BrandBand } from "@/components/home/BrandBand";
import { FaqPreview } from "@/components/home/FaqPreview";
import { ProcessSteps } from "@/components/home/ProcessSteps";
import { AboutPreview } from "@/components/home/AboutPreview";
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview";
import { FinalCta } from "@/components/home/FinalCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { DEFAULT_PROOF_STATS, getSiteSettings } from "@/lib/site";
import { listPublicServices } from "@/server/services";
import { listPublicProjects } from "@/server/projects";
import { listPublicTestimonials } from "@/server/testimonials";
import { listPublicTeamMembers } from "@/server/team";
import type { FaqItem, ProofStat } from "@/types";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Plusova Media Solution | Websites, Branding & Digital Marketing in Ethiopia",
  description:
    "Plusova Media Solution helps Ethiopian businesses grow with modern websites, branding, digital marketing, and business training in Addis Ababa.",
  path: "/",
  absoluteTitle: true,
});

export default async function HomePage() {
  const [settings, services, latestProjects, featuredProjects, testimonials, team] =
    await Promise.all([
      getSiteSettings(),
      listPublicServices(),
      listPublicProjects({ limit: 12 }),
      listPublicProjects({ limit: 6, featuredOnly: true }),
      listPublicTestimonials(),
      listPublicTeamMembers(),
    ]);

  const homeProjects = [
    ...featuredProjects,
    ...latestProjects.filter((p) => !p.isFeatured),
  ];

  const proofStats = Array.isArray(settings.proofStats)
    ? (settings.proofStats as unknown as ProofStat[])
    : DEFAULT_PROOF_STATS;

  // One question per service keeps the list short and covers every service.
  const faqItems = services.flatMap((s) =>
    Array.isArray(s.faq) ? (s.faq as unknown as FaqItem[]).slice(0, 1) : []
  );

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: settings.companyName,
    url: siteUrl,
    logo: `${siteUrl}/brand/logo.svg`,
    email: settings.email,
    telephone: settings.phonePrimary,
    sameAs: [settings.facebookUrl, settings.tiktokUrl, settings.instagramUrl],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: settings.companyName,
    url: siteUrl,
  };

  return (
    <>
      <JsonLd data={orgSchema} />
      <JsonLd data={websiteSchema} />
      <Hero services={services} videoUrl={homeProjects.find((p) => p.videoUrl)?.videoUrl} />
      <ServicesPreview services={services} />
      <AboutPreview
        imageUrl={settings.aboutImageUrl ?? "/brand/plusova-yt-banner.jpg"}
        title="A media & web team built for Ethiopian growth"
        text={settings.aboutShort}
        founder={team[0]}
      />
      <BrandBand />
      <ProcessSteps />
      <FeaturedWork projects={homeProjects} />
      <ProofStrip stats={proofStats} />
      <TestimonialsPreview testimonials={testimonials} />
      <FaqPreview items={faqItems} />
      <FinalCta settings={settings} />
    </>
  );
}
