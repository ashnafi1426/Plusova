"use client";

import { useState } from "react";
import Link from "next/link";
import { Play } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { LazyVideo } from "@/components/ui/lazy-video";
import { Section, SectionHeading } from "@/components/ui/section";
import { VideoPlayerDialog } from "@/components/portfolio/VideoPlayerDialog";

export interface TestimonialItem {
  id: string;
  quote: string;
  personName: string;
  role: string;
  businessName: string;
  photoUrl: string | null;
  videoUrl: string | null;
}

export function TestimonialsPreview({ testimonials }: { testimonials: TestimonialItem[] }) {
  const [open, setOpen] = useState(false);
  const items = testimonials.slice(0, 4);
  if (items.length === 0) return null;

  // The first story with a video gets the dark spotlight; the others become cards.
  const spotlight = items.find((t) => t.videoUrl);
  const cards = items.filter((t) => t !== spotlight);

  return (
    <>
      {spotlight?.videoUrl ? (
        <Section variant="dark">
          <div className="grid grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 lg:gap-16">
            <figure>
              <blockquote className="font-heading text-xl font-semibold leading-snug text-white sm:text-2xl lg:text-[32px]">
                &ldquo;{spotlight.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-6 text-body text-ink-200 sm:mt-7">
                <span className="block font-heading text-lg font-semibold text-white">{spotlight.personName}</span>
                {spotlight.role}, {spotlight.businessName}
              </figcaption>
            </figure>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={`Play video for ${spotlight.businessName}`}
              className="group relative aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-ink-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-ink-900"
            >
              <LazyVideo src={spotlight.videoUrl} muted aria-hidden="true" tabIndex={-1} className="h-full w-full object-cover object-[50%_30%]" />
              <span aria-hidden="true" className="absolute inset-0 bg-ink-900/35" />
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 inline-flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold-500 text-ink-900 transition-transform duration-200 group-hover:scale-110 sm:h-20 sm:w-20 lg:h-24 lg:w-24"
              >
                <Play className="ml-1 h-7 w-7 fill-current sm:h-9 sm:w-9" />
              </span>
            </button>
          </div>
          <VideoPlayerDialog
            item={{
              id: spotlight.id,
              title: spotlight.businessName,
              subtitle: `${spotlight.personName}, ${spotlight.role}`,
              videoUrl: spotlight.videoUrl,
              posterUrl: spotlight.photoUrl ?? "/brand/og-default.jpg",
            }}
            open={open}
            onOpenChange={setOpen}
          />
        </Section>
      ) : null}

      {cards.length > 0 ? (
        <Section variant="muted">
          <SectionHeading eyebrow="Client reviews" title="What clients say" />
          <div className="mx-auto mt-8 flex max-w-[1000px] flex-wrap justify-center gap-5 sm:mt-10 sm:gap-6 lg:mt-14 lg:gap-8">
            {cards.map((item) => (
              <Reveal key={item.id} className="w-full md:w-[calc(50%-1rem)]">
                <figure className="flex h-full flex-col rounded-[10px] bg-white p-5 shadow-[0_10px_40px_rgba(17,17,17,0.08)] sm:p-7 lg:p-9">
                  <span aria-hidden="true" className="h-8 font-heading text-[60px] font-black leading-none text-gold-300 sm:h-10 sm:text-[80px]">
                    &ldquo;
                  </span>
                  <blockquote className="mt-3 flex-1 text-body text-ink-700 lg:text-lg lg:leading-8">{item.quote}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-4">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-ink-900 font-heading text-lg font-bold text-gold-400"
                    >
                      {item.personName.slice(0, 1)}
                    </span>
                    <span className="text-small text-ink-700">
                      <span className="block font-heading text-body font-bold text-ink-900">{item.personName}</span>
                      {item.role}, {item.businessName}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
          <p className="mt-10 text-center">
            <Link
              href="/testimonials"
              className="inline-flex min-h-[44px] items-center text-body font-bold text-gold-700 underline underline-offset-4 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              Read all client stories
            </Link>
          </p>
        </Section>
      ) : null}
    </>
  );
}
