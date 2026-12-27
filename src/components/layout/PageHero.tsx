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

/** Centred title over a tinted photo, with a breadcrumb line underneath. */
export function PageHero({ title, subtitle, imageUrl = "/brand/hero-bg.jpg", imagePosition = "50% 30%", children }: PageHeroProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#1b1a24] text-white">
        {/* The photos are upright, so a soft copy fills the width and the sharp one stays near its real size. */}
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <CloudinaryImage src={imageUrl} alt="" fill priority sizes="256px" className="hidden scale-125 object-cover blur-2xl md:block" />
          <div className="absolute inset-y-0 right-0 w-full md:w-[46%] md:[mask-image:linear-gradient(to_right,transparent,black_30%,black_85%,transparent)]">
            <CloudinaryImage
              src={imageUrl}
              alt=""
              fill
              priority
              sizes="(max-width: 768px) 100vw, 46vw"
              className="object-cover"
              style={{ objectPosition: imagePosition }}
            />
          </div>
          <div className="absolute inset-0 bg-[#1b1a24]/75" />
        </div>
        <div className="mx-auto w-full max-w-[700px] px-4 py-16 text-center sm:px-6 lg:pb-[110px] lg:pt-[100px]">
          <h1 className="text-balance font-heading text-[32px] font-black leading-10 text-white lg:text-[40px] lg:leading-[48px]">
            {title}
          </h1>
          {subtitle ? <p className="mt-2 text-lg leading-7 text-white lg:text-[22px] lg:leading-8">{subtitle}</p> : null}
          {children ? <div className="mt-7">{children}</div> : null}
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
            <li aria-hidden="true" className="text-ink-500">»</li>
            <li aria-current="page" className="text-ink-500">{title}</li>
          </ol>
        </nav>
      </div>
    </>
  );
}
