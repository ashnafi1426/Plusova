"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Volume2, VolumeX } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { cloudinaryImageLoader } from "@/lib/cloudinary-loader";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { trackEvent } from "@/lib/analytics";
import { formatIndustry } from "@/lib/seo";
import type { PublicProjectCardData } from "@/components/portfolio/VideoCard";

export interface VideoPlayerItem {
  id: string;
  title: string;
  subtitle?: string;
  videoUrl: string | null;
  posterUrl: string;
  caseStudySlug?: string;
}

export function toVideoPlayerItem(project: PublicProjectCardData): VideoPlayerItem {
  return {
    id: project.id,
    title: project.title,
    subtitle: `${project.clientName} · ${formatIndustry(project.industry)}`,
    videoUrl: project.videoUrl,
    posterUrl: project.posterUrl,
    caseStudySlug: project.slug,
  };
}

interface VideoPlayerDialogProps {
  item: VideoPlayerItem | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function VideoPlayerDialog({
  item,
  open,
  onOpenChange,
}: VideoPlayerDialogProps) {
  const [muted, setMuted] = useState(true);
  const reducedMotion = useReducedMotion();
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (open && item) {
      setMuted(true);
      trackEvent("video_play", {
        project_id: item.id,
        title: item.title,
      });
    }
  }, [open, item]);

  const toggleMute = () => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (videoRef.current) {
      videoRef.current.muted = nextMuted;
    }
  };

  if (!item) return null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md border-ink-700 bg-ink-900 p-4 text-white sm:p-6">
        <DialogHeader>
          <DialogTitle className="text-white">{item.title}</DialogTitle>
          {item.subtitle ? (
            <DialogDescription className="text-ink-200">
              {item.subtitle}
            </DialogDescription>
          ) : null}
        </DialogHeader>

        <div className="relative mx-auto aspect-[9/16] w-[min(100%,340px,max(170px,calc((100dvh-15rem)*0.5625)))] overflow-hidden rounded-card bg-black">
          {item.videoUrl ? (
            <>
              <video
                ref={videoRef}
                src={item.videoUrl}
                poster={item.posterUrl}
                controls
                playsInline
                muted={muted}
                autoPlay={!reducedMotion}
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={toggleMute}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="absolute right-3 top-3 inline-flex h-11 items-center gap-1.5 rounded-pill bg-ink-900/80 px-3 text-xs font-semibold text-white backdrop-blur-xs transition-colors hover:bg-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                {muted ? (
                  <>
                    <VolumeX className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    Unmute
                  </>
                ) : (
                  <>
                    <Volume2 className="h-4 w-4 text-gold-400" aria-hidden="true" />
                    Mute
                  </>
                )}
              </button>
            </>
          ) : (
            <div className="relative h-full w-full">
              <Image
                loader={cloudinaryImageLoader}
                src={item.posterUrl}
                alt={item.title}
                fill
                sizes="340px"
                className="object-cover"
              />
            </div>
          )}
        </div>

        {item.caseStudySlug ? (
          <div className="mt-2 flex justify-center">
            <Button asChild variant="primary" size="md" className="w-full">
              <Link href={`/portfolio/${item.caseStudySlug}`}>Read full case study</Link>
            </Button>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
