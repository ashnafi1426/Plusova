"use client";

import { useState } from "react";
import { VideoCard, type PublicProjectCardData } from "@/components/portfolio/VideoCard";
import {
  VideoPlayerDialog,
  type VideoPlayerItem,
} from "@/components/portfolio/VideoPlayerDialog";
import { formatIndustry } from "@/lib/seo";

interface RelatedProjectsSectionProps {
  projects: PublicProjectCardData[];
}

export function RelatedProjectsSection({ projects }: RelatedProjectsSectionProps) {
  const [activeVideo, setActiveVideo] = useState<VideoPlayerItem | null>(null);
  const items = projects.slice(0, 3);

  if (items.length === 0) return null;

  return (
    <>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((project) => (
          <VideoCard
            key={project.id}
            project={project}
            onPlay={(p) =>
              setActiveVideo({
                id: p.id,
                title: p.title,
                subtitle: `${p.clientName} · ${formatIndustry(p.industry)}`,
                videoUrl: p.videoUrl,
                posterUrl: p.posterUrl,
                caseStudySlug: p.slug,
              })
            }
          />
        ))}
      </div>

      <VideoPlayerDialog
        item={activeVideo}
        open={Boolean(activeVideo)}
        onOpenChange={(open) => {
          if (!open) setActiveVideo(null);
        }}
      />
    </>
  );
}
