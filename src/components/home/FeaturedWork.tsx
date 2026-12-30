"use client";

import { useState } from "react";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { VideoCard, type PublicProjectCardData } from "@/components/portfolio/VideoCard";
import {
  VideoPlayerDialog,
  toVideoPlayerItem,
  type VideoPlayerItem,
} from "@/components/portfolio/VideoPlayerDialog";

export function FeaturedWork({ projects }: { projects: PublicProjectCardData[] }) {
  const [activeVideo, setActiveVideo] = useState<VideoPlayerItem | null>(null);

  if (projects.length === 0) return null;

  // Projects with footage lead; everyone else is credited by name in the client band.
  const ordered = [...projects.filter((p) => p.videoUrl), ...projects.filter((p) => !p.videoUrl)];
  const shown = ordered.slice(0, 3);
  const others = ordered.slice(3);

  return (
    <>
      <Section variant="muted">
        <SectionHeading
          eyebrow="Our portfolio"
          title="Recent work"
          subtitle="Websites, branding, and business content made for Ethiopian brands. Tap a project to view details."
        />

        {/* Swipeable on phones, three across from tablet up */}
        <Reveal className="-mx-4 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:mt-10 sm:grid sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:mt-14 lg:gap-8">
          {shown.map((project) => (
            <div key={project.id} className="w-[68%] max-w-[260px] shrink-0 snap-center sm:w-auto sm:max-w-none">
              <VideoCard project={project} onPlay={(p) => setActiveVideo(toVideoPlayerItem(p))} />
            </div>
          ))}
        </Reveal>

        <div className="mt-10 text-center sm:mt-12">
          <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
            <Link href="/portfolio">View all projects</Link>
          </Button>
        </div>
      </Section>

      {others.length > 0 ? (
        <section className="bg-gold-500 py-12 text-ink-900 lg:py-16">
          <div className="mx-auto w-full max-w-container px-4 text-center sm:px-6">
            <h2 className="font-heading text-lg font-medium lg:text-xl">We also create content for</h2>
            <ul className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-1 sm:gap-x-10">
              {others.map((project) => (
                <li key={project.id}>
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex min-h-[44px] items-center font-heading text-base font-extrabold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink-900 sm:text-xl lg:text-2xl"
                  >
                    {project.clientName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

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
