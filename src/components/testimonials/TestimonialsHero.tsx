import Link from "next/link";
import { BarChart3, Eye, Play, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

interface TestimonialsHeroProps {
  imageUrl?: string;
}

export function TestimonialsHero({
  imageUrl = "/uploads/projects/1798483821677-123e077f.png",
}: TestimonialsHeroProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#074452] pb-10 pt-5 text-white sm:pb-12 sm:pt-7 lg:pb-12 lg:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[10%] top-1/2 -z-10 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-gold-500/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-0 -z-10 h-72 w-72 rounded-full bg-gold-500/5 blur-[100px]"
        />

        <div className="mx-auto grid w-full max-w-container grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
              Testimonials
            </p>
            <h1 className="mt-2.5 text-balance font-heading text-[34px] font-black leading-tight text-white sm:text-[46px] lg:text-[56px]">
              Client stories
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0">
              What business owners say about working with us.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button
                asChild
                variant="primary"
                size="lg"
                className="w-full rounded-[12px] px-7 sm:w-auto"
              >
                <Link href="/contact">Get a quote</Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full rounded-full border-white/40 bg-transparent px-6 text-white hover:border-gold-500 hover:bg-white/5 hover:text-gold-400 sm:w-auto"
              >
                <a href="#testimonials-grid">
                  <Play className="mr-1.5 h-4 w-4 fill-current" aria-hidden="true" />
                  Watch video reviews
                </a>
              </Button>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <div className="flex items-center gap-0.5 text-gold-500" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="text-small font-medium text-white/85">
                4.9 / 5 average &bull; 50+ brands across Ethiopia
              </p>
            </div>
          </div>

          {/* Right column: Real client phone mockup + floating metric badges */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-[260px] sm:max-w-[290px]">
              {/* Left floating badge: +120% reach */}
              <div className="absolute -left-4 top-[18%] z-20 flex items-center gap-2.5 rounded-[12px] border border-gold-500/45 bg-[#053540]/90 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md sm:-left-16 sm:px-4 sm:py-2.5">
                <BarChart3 className="h-5 w-5 shrink-0 text-gold-500 sm:h-6 sm:w-6" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-extrabold leading-none text-white sm:text-lg">
                    +120%
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/70 sm:text-xs">reach</p>
                </div>
              </div>

              {/* Right floating badge: 1.2M views */}
              <div className="absolute -right-4 top-[42%] z-20 flex items-center gap-2.5 rounded-[12px] border border-gold-500/45 bg-[#053540]/90 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)] backdrop-blur-md sm:-right-16 sm:px-4 sm:py-2.5">
                <Eye className="h-5 w-5 shrink-0 text-gold-500 sm:h-6 sm:w-6" aria-hidden="true" />
                <div>
                  <p className="font-heading text-sm font-extrabold leading-none text-white sm:text-lg">
                    1.2M
                  </p>
                  <p className="mt-0.5 text-[11px] text-white/70 sm:text-xs">views</p>
                </div>
              </div>

              {/* Phone shell */}
              <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[32px] border-[6px] border-[#222226] bg-white shadow-[0_24px_70px_rgba(227,169,60,0.22)] ring-1 ring-gold-500/40">
                <CloudinaryImage
                  src={imageUrl}
                  alt="4U Cosmetics TikTok client growth screenshot"
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 260px, 290px"
                  className="object-contain object-top"
                />
              </div>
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
              Client stories
            </li>
          </ol>
        </nav>
      </div>
    </>
  );
}
