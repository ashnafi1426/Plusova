import type { ReactNode } from "react";
import Link from "next/link";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  imageUrl?: string;
  /** CSS object-position: which part of the photo to keep in view. */
  imagePosition?: string;
  children?: ReactNode;
}

/** Dark hero with text on the left and a proportional uncropped photo frame on the right. */
export function PageHero({
  title,
  subtitle,
  imageUrl = "/uploads/site/about-studio.jpg",
  imagePosition = "50% 25%",
  children,
}: PageHeroProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#074452] pb-10 pt-5 text-white sm:pb-12 sm:pt-7 lg:pb-12 lg:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 -z-10 h-80 w-80 rounded-full border border-gold-500/15 bg-gold-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-16 -z-10 h-72 w-72 rounded-full border border-gold-500/15 bg-gold-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 -z-10 h-96 w-96 -translate-y-1/2 rounded-full bg-gold-500/15 blur-[110px]"
        />

        <div className="relative z-10 mx-auto grid w-full max-w-container grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Title, Subtitle, CTA */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <h1 className="text-balance font-heading text-[34px] font-black leading-tight text-white sm:text-[44px] lg:text-[54px]">
              {title}
            </h1>
            {subtitle ? (
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0">
                {subtitle}
              </p>
            ) : null}
            {children ? (
              <div className="mt-7 flex justify-center lg:justify-start">{children}</div>
            ) : null}
          </div>

          {/* Right column: Proportional 2:3 frame with subtle gold border */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[2/3] w-full max-w-[280px] overflow-hidden rounded-[20px] border border-gold-500/60 bg-ink-900 shadow-[0_20px_60px_rgba(227,169,60,0.16)] sm:max-w-[330px]">
              <CloudinaryImage
                src={imageUrl}
                alt={title}
                fill
                loading="eager"
                sizes="(max-width: 640px) 280px, 330px"
                className="object-contain"
                style={{ objectPosition: imagePosition }}
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white">
        <nav aria-label="Breadcrumb" className="mx-auto w-full max-w-container px-4 sm:px-6">
          <ol className="flex items-center gap-3 border-b border-ink-200 py-4 text-small font-bold">
            <li>
              <Link
                href="/"
                className="inline-flex min-h-[44px] items-center text-gold-700 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                Home
              </Link>
            </li>
            <li aria-hidden="true" className="text-ink-500">
              »
            </li>
            <li aria-current="page" className="text-ink-500">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </>
  );
}
