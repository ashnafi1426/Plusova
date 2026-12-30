import Link from "next/link";
import { ArrowRight, Camera, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

interface ServicesHeroProps {
  imageUrl?: string;
}

const METRICS = [
  { value: "37K+", label: "TikTok followers", star: false },
  { value: "221K+", label: "TikTok likes", star: false },
  { value: "5.0", label: "Client rating", star: true },
] as const;

export function ServicesHero({
  imageUrl = "/brand/service-website.svg",
}: ServicesHeroProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#074452] pb-10 pt-5 text-white sm:pb-12 sm:pt-7 lg:pb-12 lg:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[8%] top-1/2 -z-10 h-[440px] w-[440px] -translate-y-1/2 rounded-full bg-gold-500/15 blur-[110px]"
        />

        <div className="mx-auto grid w-full max-w-container grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
          {/* Left column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-3 lg:flex">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
                Our Services
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-gold-500/60" />
            </div>

            <h1 className="mt-3 font-heading text-[34px] font-black leading-[1.08] text-white sm:text-[46px] lg:text-[54px]">
              Services built to{" "}
              <span className="text-gold-500">grow your business</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-body text-white/80 lg:mx-0 lg:text-lg">
              Choose one service or combine them into a monthly plan, built around
              what your business needs.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Button asChild variant="primary" size="lg" className="w-full rounded-[10px] sm:w-auto">
                <Link href="/contact">
                  Get a free quote
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full rounded-[10px] border-white/30 bg-transparent text-white hover:border-gold-500 hover:bg-white/5 hover:text-gold-400 sm:w-auto"
              >
                <Link href="/portfolio">View portfolio</Link>
              </Button>
            </div>

            <ul className="mt-8 grid grid-cols-3 divide-x divide-white/15 border-t border-white/15 pt-6 text-left">
              {METRICS.map(({ value, label, star }) => (
                <li key={label} className="px-2 first:pl-0 last:pr-0 sm:px-4">
                  <p className="flex items-center gap-1.5 font-heading text-xl font-extrabold leading-none text-white sm:text-2xl">
                    {value}
                    {star ? (
                      <Star className="h-4 w-4 fill-gold-500 text-gold-500 sm:h-5 sm:w-5" aria-hidden="true" />
                    ) : null}
                  </p>
                  <p className="mt-1.5 text-xs text-white/65 sm:text-small">{label}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Gold-framed real photo + floating frosted badge */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-[440px]">
              {/* Subtle circular gold ring */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full border border-gold-500/15"
              />
              {/* Gold dot accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-5 top-3 hidden h-24 w-16 bg-[radial-gradient(#5CC6D6_1.5px,transparent_1.5px)] opacity-60 [background-size:12px_12px] sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-6 bottom-20 hidden h-24 w-16 bg-[radial-gradient(#5CC6D6_1.5px,transparent_1.5px)] opacity-60 [background-size:12px_12px] sm:block"
              />

              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[20px] border-2 border-gold-500/75 bg-ink-900 shadow-[0_24px_60px_rgba(92,198,214,0.18)]">
                <CloudinaryImage
                  src={imageUrl}
                  alt="Plusova Media Solution creative studio"
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, 440px"
                  className="object-cover object-center"
                />
              </div>

              {/* Floating frosted glass badge */}
              <div className="relative z-10 -mt-10 ml-2 mr-4 flex items-center gap-3 rounded-[14px] border border-white/20 bg-[#053540]/85 p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.55)] backdrop-blur-md sm:-ml-8 sm:mr-10 sm:p-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-gold-500/15 text-gold-500">
                  <Camera className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-sm font-bold leading-snug text-white sm:text-base">
                    Photo &amp; Video Production
                  </p>
                  <p className="truncate text-xs text-white/70">
                    Creative content that converts
                  </p>
                </div>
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
              Our services
            </li>
          </ol>
        </nav>
      </div>
    </>
  );
}
