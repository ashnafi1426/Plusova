import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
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
    "Bruk Yosef founded KEY Digital Marketing to give Ethiopian businesses world-class content and digital presence on TikTok and Instagram Reels.",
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
      <PageHero
        title="Who we are"
        subtitle="A video and social media team that wants Ethiopian businesses to look as good online as they are in person."
        imageUrl="/brand/page-about.jpg" imagePosition="50% 4%"
      />

      <AboutPreview
        variant="white"
        imageUrl={settings.aboutImageUrl ?? "/uploads/site/about-studio.jpg"}
        title="Founded by Bruk Yosef to help local brands stand out"
        text="Bruk Yosef founded KEY Digital Marketing with one vision: give Ethiopian businesses the same world-class content and digital presence that global brands command."
        founder={team[0]}
      >
        <p className="mt-4 text-body text-ink-700">
          The team brings together videography, post-production and social strategy, so one
          crew takes your video from idea to published post on TikTok and Instagram Reels.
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
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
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
