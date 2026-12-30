"use client";

import { useState } from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { LazyVideo } from "@/components/ui/lazy-video";
import { Section } from "@/components/ui/section";
import {
  VideoPlayerDialog,
  type VideoPlayerItem,
} from "@/components/portfolio/VideoPlayerDialog";
import { cloudinaryImageLoader } from "@/lib/cloudinary-loader";
import { cn } from "@/lib/utils";

export interface PublicTestimonialData {
  id: string;
  quote: string;
  personName: string;
  role: string;
  businessName: string;
  photoUrl: string | null;
  videoUrl: string | null;
}

interface TestimonialsGridProps {
  testimonials: PublicTestimonialData[];
}

export function TestimonialsGrid({ testimonials }: TestimonialsGridProps) {
  const [activeVideo, setActiveVideo] = useState<VideoPlayerItem | null>(null);

  const openVideo = (t: PublicTestimonialData) => {
    setActiveVideo({
      id: t.id,
      title: t.businessName,
      subtitle: `${t.personName}, ${t.role}`,
      videoUrl: t.videoUrl,
      posterUrl: t.photoUrl ?? "/brand/og-default.jpg",
    });
  };

  const frame = "relative block aspect-[4/5] w-full overflow-hidden rounded-card bg-ink-900";

  return (
    <Section variant="white">
      <h2 className="sr-only">What our clients say</h2>
      <div className="space-y-8 sm:space-y-12 lg:space-y-20">
        {testimonials.map((t, idx) => {
          const hasMedia = Boolean(t.videoUrl || t.photoUrl);
          return (
            <figure
              key={t.id}
              className="grid grid-cols-1 items-center gap-6 rounded-2xl border border-ink-200/80 bg-ink-50/40 p-4 sm:p-6 md:grid-cols-12 md:gap-12 md:rounded-none md:border-0 md:bg-transparent md:p-0"
            >
              {hasMedia ? (
                <div
                  className={cn(
                    "mx-auto w-full max-w-[280px] sm:max-w-[320px] md:col-span-4 md:mx-0",
                    idx % 2 === 1 && "md:order-2 md:col-start-9 md:ml-auto"
                  )}
                >
                  {t.videoUrl ? (
                    <button
                      type="button"
                      onClick={() => openVideo(t)}
                      aria-label={`Play video for ${t.businessName}`}
                      className={cn(
                        frame,
                        "group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2"
                      )}
                    >
                      <LazyVideo
                        src={t.videoUrl}
                        poster={t.photoUrl ?? undefined}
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
                  ) : t.photoUrl ? (
                    <div className={frame}>
                      <Image
                        loader={cloudinaryImageLoader}
                        src={t.photoUrl}
                        alt={t.personName}
                        fill
                        sizes="(max-width: 768px) 280px, 320px"
                        className="object-cover"
                      />
                    </div>
                  ) : null}
                </div>
              ) : null}

              <div
                className={cn(
                  "text-center md:text-left",
                  hasMedia ? "md:col-span-8" : "md:col-span-12"
                )}
              >
                <blockquote className="font-heading text-lg font-semibold leading-relaxed tracking-tight text-ink-900 sm:text-2xl sm:leading-snug lg:text-[30px]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-small text-ink-700 sm:mt-5 sm:text-body">
                  <span className="block font-bold text-ink-900">{t.personName}</span>
                  {t.role}, {t.businessName}
                </figcaption>
              </div>
            </figure>
          );
        })}
      </div>

      <VideoPlayerDialog
        item={activeVideo}
        open={Boolean(activeVideo)}
        onOpenChange={(open) => {
          if (!open) setActiveVideo(null);
        }}
      />
    </Section>
  );
}
