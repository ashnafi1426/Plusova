import { Suspense } from "react";
import type { Metadata } from "next";
import { Section } from "@/components/ui/section";
import { FinalCta } from "@/components/home/FinalCta";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PortfolioGrid } from "@/components/portfolio/PortfolioGrid";
import { Skeleton } from "@/components/ui/skeleton";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";
import { listPublicProjects } from "@/server/projects";
import { listPublicServices } from "@/server/services";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: "Our Work & Clients",
  description:
    "Websites, branding, and digital marketing campaigns built for Ethiopian businesses by Plusova Media Solution.",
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
      <PortfolioHero tiktokUrl={settings.tiktokUrl} />

      <Section id="portfolio-grid" variant="white" className="py-10 lg:py-14">
        <Suspense
          fallback={
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {Array.from({ length: 8 }).map((_, idx) => (
                <Skeleton key={idx} className="aspect-[9/19] w-full rounded-[16px]" />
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
