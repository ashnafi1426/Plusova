"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Industry } from "@prisma/client";
import { Play } from "lucide-react";
import { LazyVideo } from "@/components/ui/lazy-video";
import { cloudinaryImageLoader } from "@/lib/cloudinary-loader";
import { formatIndustry } from "@/lib/seo";
import { cn } from "@/lib/utils";

export interface PublicProjectCardData {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  industry: Industry;
  summary?: string;
  problem?: string;
  solution?: string;
  videoUrl: string | null;
  posterUrl: string;
  results: Array<{ label: string; value: string }>;
  services?: Array<{ service: { slug: string; name: string } }>;
}

interface VideoCardProps {
  project: PublicProjectCardData;
  onPlay: (project: PublicProjectCardData) => void;
}

export function VideoCard({ project, onPlay }: VideoCardProps) {
  const [isScreenshot, setIsScreenshot] = useState(false);
  const caseStudyHref = `/portfolio/${project.slug}`;
  const frame =
    "relative block aspect-[4/5] w-full overflow-hidden rounded-[16px] bg-ink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2";

  return (
    <article className="group">
      {project.videoUrl ? (
        <button
          type="button"
          onClick={() => onPlay(project)}
          aria-label={`Play ${project.title}`}
          className={frame}
        >
          <LazyVideo
            src={project.videoUrl}
            poster={project.posterUrl}
            muted
            aria-hidden="true"
            tabIndex={-1}
            className="h-full w-full object-cover"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-4 left-4 inline-flex h-12 w-12 items-center justify-center rounded-pill bg-gold-500 text-ink-900 transition-transform duration-200 group-hover:scale-110"
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </button>
      ) : (
        <Link href={caseStudyHref} aria-label={`View ${project.title}`} className={frame}>
          {/* Phone screenshots of a client's profile are cropped to the video grid, hiding contact details */}
          <Image
            loader={cloudinaryImageLoader}
            src={project.posterUrl}
            alt=""
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            onLoad={(e) => {
              const { naturalWidth, naturalHeight } = e.currentTarget;
              setIsScreenshot(naturalHeight > naturalWidth * 1.9);
            }}
            className={cn(
              "object-cover",
              isScreenshot
                ? "origin-bottom scale-[1.3] object-bottom"
                : "transition-transform duration-300 group-hover:scale-[1.03]"
            )}
          />
        </Link>
      )}

      <div className="mt-2 px-2 text-center">
        <h3 className="text-body font-bold lg:text-lg">
          <Link
            href={caseStudyHref}
            className="inline-flex min-h-[44px] items-center break-words text-ink-900 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            {project.clientName}
          </Link>
        </h3>
        <p className="line-clamp-2 break-words text-small text-ink-700">
          {project.title}
        </p>
        <p className="text-small text-ink-700">
          {formatIndustry(project.industry)}
        </p>
      </div>
    </article>
  );
}
