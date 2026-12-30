import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero";
import { FinalCta } from "@/components/home/FinalCta";
import { AboutPreview } from "@/components/home/AboutPreview";
import { ProofStrip } from "@/components/home/ProofStrip";
import { Section, SectionHeading } from "@/components/ui/section";
import { TeamCard } from "@/components/about/TeamCard";
import { buildMetadata } from "@/lib/seo";
import { DEFAULT_PROOF_STATS, getSiteSettings } from "@/lib/site";
import { listPublicTeamMembers } from "@/server/team";
import type { ProofStat } from "@/types";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Who We Are",
  description:
    "Plusova Media Solution is a media company in Addis Ababa helping Ethiopian businesses grow with websites, branding, and digital marketing.",
  path: "/about",
});

export default async function AboutPage() {
  const [settings, team] = await Promise.all([
    getSiteSettings(),
    listPublicTeamMembers(),
  ]);

  const proofStats = Array.isArray(settings.proofStats)
    ? (settings.proofStats as unknown as ProofStat[])
    : DEFAULT_PROOF_STATS;

  return (
    <>
      <AboutHero imageUrl={settings.aboutImageUrl ?? "/brand/plusova-yt-banner.jpg"} />

      <AboutPreview
        variant="white"
        imageUrl={settings.aboutImageUrl ?? "/brand/plusova-yt-banner.jpg"}
        title="Helping Ethiopian businesses reach more customers"
        text="Plusova Media Solution was built in Addis Ababa to help Ethiopian businesses grow through modern websites, strong brand identity, and results-driven digital marketing."
        founder={team[0]}
      >
        <p className="mt-4 text-body text-ink-700">
          From research and logo design to web development, social media content, and
          practical business training, our team helps your brand stand out online.
        </p>
      </AboutPreview>

      <ProofStrip stats={proofStats} />

      {/* Team Grid (Dynamic from Admin -> Team) */}
      {team.length > 0 ? (
        <Section variant="muted">
          <SectionHeading
            eyebrow="Our team"
            title="Meet the team"
            subtitle="The creative minds behind your production, editing, and growth."
          />
          <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:grid-cols-2 lg:mt-12 lg:grid-cols-3">
            {team.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </Section>
      ) : null}

      <FinalCta settings={settings} title="Ready to work with our team?" />
    </>
  );
}
