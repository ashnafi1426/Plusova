import { Suspense } from "react";
import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCta } from "@/components/home/FinalCta";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";
import { listPublicProjects } from "@/server/projects";
import { listPublicServices } from "@/server/services";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Our Work & Clients",
  description:
    "Real 9:16 vertical videos, content, and TikTok campaigns built for Ethiopian brands by Key Digital Marketing.",
  path: "/portfolio",
});

const PAGE_SIZE = 50;

export default async function PortfolioPage() {
  const [projects, services, settings] = await Promise.all([
    listPublicProjects({ limit: PAGE_SIZE }),
    listPublicServices(),
    getSiteSettings(),
  ]);

  const nextCursor =
    projects.length === PAGE_SIZE ? projects[projects.length - 1]?.id ?? null : null;

  const availableIndustries = Array.from(new Set(projects.map((p) => p.industry)));
  const linkedServiceSlugs = new Set(
    projects.flatMap((p) => p.services.map((ps) => ps.service.slug))
  );
  const serviceOptions = services
    .filter((s) => linkedServiceSlugs.has(s.slug))
    .map((s) => ({ slug: s.slug, name: s.name }));

  return (
    <>
      <PageHero
        title="Our work"
        subtitle="Vertical videos and TikTok campaigns made for Ethiopian businesses. Tap a video to watch it in full."
        imageUrl="/brand/page-portfolio.jpg"
        imagePosition="50% 38%"
      >
        <Button
          asChild
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          <a href={settings.tiktokUrl} target="_blank" rel="noopener noreferrer">
            See more on TikTok
          </a>
        </Button>
      </PageHero>

      <Section variant="white" className="py-10 lg:py-14">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <Skeleton key={idx} className="aspect-[4/5] w-full" />
              ))}
            </div>
          }
        >
          <PortfolioGrid
            initialProjects={projects}
            initialNextCursor={nextCursor}
            availableIndustries={availableIndustries}
            services={serviceOptions}
            pageSize={PAGE_SIZE}
          />
        </Suspense>
      </Section>

      <FinalCta settings={settings} title="Want videos like these for your business?" />
    </>
  );
}
