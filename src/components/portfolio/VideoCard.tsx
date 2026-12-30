"use client";

import Image from "next/image";
import Link from "next/link";
import type { Industry } from "@prisma/client";
import { Play } from "lucide-react";
import { cloudinaryImageLoader } from "@/lib/cloudinary-loader";
import { formatIndustry } from "@/lib/seo";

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
  const caseStudyHref = `/portfolio/${project.slug}`;
  const tiktokHandle = project.results?.find((r) => r.label === "TikTok")?.value;
  const followers = project.results?.find((r) => r.label === "Followers")?.value;
  const frame =
    "relative block aspect-[4/3] w-full overflow-hidden rounded-[16px] border border-ink-200 bg-ink-900 transition-all duration-300 group-hover:border-gold-500 group-hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2";

  return (
    <article className="group flex flex-col">
      <div className={frame}>
        <Link href={caseStudyHref} aria-label={`View ${project.title}`} className="block h-full w-full">
          <Image
            loader={cloudinaryImageLoader}
            src={project.posterUrl}
            alt={project.clientName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 380px"
            className="object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col justify-end bg-gradient-to-t from-ink-900/95 via-ink-900/70 to-transparent p-4 pt-16 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <p className="truncate text-base font-bold text-white">{project.clientName}</p>
            {tiktokHandle ? (
              <p className="mt-0.5 truncate text-small font-medium text-gold-400">
                {tiktokHandle}
                {followers ? ` · ${followers}` : ""}
              </p>
            ) : null}
            <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-gold-400">
              View Case Study →
            </p>
          </div>
        </Link>

        {project.videoUrl ? (
          <button
            type="button"
            onClick={() => onPlay(project)}
            aria-label={`Play ${project.title}`}
            className="absolute bottom-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-pill bg-gold-500 text-ink-900 shadow-md transition-transform duration-200 hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </button>
        ) : null}
      </div>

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
