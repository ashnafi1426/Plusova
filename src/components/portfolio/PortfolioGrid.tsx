"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import type { Industry } from "@prisma/client";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  PortfolioFilters,
  type ServiceFilterOption,
} from "@/components/portfolio/PortfolioFilters";
import { VideoCard, type PublicProjectCardData } from "@/components/portfolio/VideoCard";
import {
  VideoPlayerDialog,
  toVideoPlayerItem,
  type VideoPlayerItem,
} from "@/components/portfolio/VideoPlayerDialog";

interface PortfolioGridProps {
  initialProjects: PublicProjectCardData[];
  initialNextCursor: string | null;
  availableIndustries?: Industry[];
  services: ServiceFilterOption[];
  pageSize?: number;
}

export function PortfolioGrid({
  initialProjects,
  initialNextCursor,
  availableIndustries,
  services,
  pageSize = 9,
}: PortfolioGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlIndustry = (searchParams.get("industry") as Industry | null) ?? "";
  const urlService = searchParams.get("service") ?? "";

  const [projects, setProjects] = useState<PublicProjectCardData[]>(initialProjects);
  const [nextCursor, setNextCursor] = useState<string | null>(initialNextCursor);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [activeVideo, setActiveVideo] = useState<VideoPlayerItem | null>(null);

  const fetchProjects = useCallback(
    async (industry: Industry | "", service: string, cursor?: string) => {
      const qs = new URLSearchParams();
      if (industry) qs.set("industry", industry);
      if (service) qs.set("service", service);
      qs.set("limit", String(pageSize));
      if (cursor) qs.set("cursor", cursor);

      const res = await fetch(`/api/projects?${qs.toString()}`).catch(() => null);
      if (!res?.ok) return null;
      const json = (await res.json()) as {
        success: boolean;
        data?: { projects: PublicProjectCardData[]; nextCursor: string | null };
      };
      return json.success ? json.data ?? null : null;
    },
    [pageSize]
  );

  useEffect(() => {
    let active = true;
    const loadFiltered = async () => {
      setLoading(true);
      const data = await fetchProjects(urlIndustry, urlService);
      if (!active) return;
      setProjects(data?.projects ?? []);
      setNextCursor(data?.nextCursor ?? null);
      setLoading(false);
    };

    if ((urlIndustry || urlService) && initialNextCursor === null) {
      const filtered = initialProjects.filter((p) => {
        const matchesIndustry = !urlIndustry || p.industry === urlIndustry;
        const matchesService =
          !urlService ||
          Boolean(p.services?.some((ps) => ps.service.slug === urlService));
        return matchesIndustry && matchesService;
      });
      setProjects(filtered);
      setNextCursor(null);
      setLoading(false);
    } else if (urlIndustry || urlService) {
      void loadFiltered();
    } else {
      setProjects(initialProjects);
      setNextCursor(initialNextCursor);
      // A filter request may have been cancelled half-way (e.g. the Back button).
      setLoading(false);
    }

    return () => {
      active = false;
    };
  }, [urlIndustry, urlService, fetchProjects, initialProjects, initialNextCursor]);

  const updateUrl = (industry: Industry | "", service: string) => {
    const qs = new URLSearchParams();
    if (industry) qs.set("industry", industry);
    if (service) qs.set("service", service);
    const query = qs.toString();
    router.push(query ? `/portfolio?${query}` : "/portfolio", { scroll: false });
  };

  const handleLoadMore = async () => {
    if (!nextCursor || loadingMore) return;
    setLoadingMore(true);
    const data = await fetchProjects(urlIndustry, urlService, nextCursor);
    if (data) {
      setProjects((prev) => [...prev, ...data.projects]);
      setNextCursor(data.nextCursor);
    }
    setLoadingMore(false);
  };

  return (
    <div className="space-y-10">
      <PortfolioFilters
        selectedIndustry={urlIndustry}
        selectedService={urlService}
        availableIndustries={availableIndustries}
        services={services}
        onIndustryChange={(ind) => {
          if (!ind || initialNextCursor !== null) {
            updateUrl(ind, urlService);
            return;
          }
          const hasCombo =
            !urlService ||
            initialProjects.some(
              (p) =>
                p.industry === ind &&
                Boolean(p.services?.some((ps) => ps.service.slug === urlService))
            );
          updateUrl(ind, hasCombo ? urlService : "");
        }}
        onServiceChange={(svc) => {
          if (!svc || initialNextCursor !== null) {
            updateUrl(urlIndustry, svc);
            return;
          }
          const hasCombo =
            !urlIndustry ||
            initialProjects.some(
              (p) =>
                p.industry === urlIndustry &&
                Boolean(p.services?.some((ps) => ps.service.slug === svc))
            );
          updateUrl(hasCombo ? urlIndustry : "", svc);
        }}
        onClear={() => updateUrl("", "")}
      />

      {loading ? (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, idx) => (
            <Skeleton key={idx} className="aspect-[9/19] w-full rounded-[16px]" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div className="rounded-card border border-ink-200 bg-ink-50 p-12 text-center">
          <p className="text-h3 text-ink-900">No projects match those filters</p>
          <p className="mt-2 text-body text-ink-700">
            Try clearing your filters to see all our client campaigns.
          </p>
          <Button
            type="button"
            variant="primary"
            size="md"
            className="mt-6"
            onClick={() => updateUrl("", "")}
          >
            Clear filters
          </Button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 lg:gap-y-12">
            {projects.map((project) => (
              <VideoCard key={project.id} project={project} onPlay={(p) => setActiveVideo(toVideoPlayerItem(p))} />
            ))}
          </div>

          {nextCursor ? (
            <div className="flex justify-center">
              <Button
                type="button"
                variant="secondary"
                size="lg"
                onClick={handleLoadMore}
                disabled={loadingMore}
              >
                {loadingMore ? "Loading..." : "Load more work"}
              </Button>
            </div>
          ) : null}

        </>
      )}

      <VideoPlayerDialog
        item={activeVideo}
        open={Boolean(activeVideo)}
        onOpenChange={(open) => {
          if (!open) setActiveVideo(null);
        }}
      />
    </div>
  );
}
