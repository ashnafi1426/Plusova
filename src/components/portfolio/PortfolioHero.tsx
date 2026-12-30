import Link from "next/link";
import { ArrowRight, BarChart3, Eye, Play, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

interface PortfolioHeroProps {
  tiktokUrl: string;
}

const SHOWCASE_CARDS = [
  {
    src: "/uploads/projects/yt-0-vwsvUpjbA.jpg",
    alt: "Plusova Media Solution — 3 Secrets of Business Success",
    label: "Business · YouTube",
    tall: false,
  },
  {
    src: "/uploads/projects/yt-oD7zmR7CMfw.jpg",
    alt: "Plusova Media Solution — Time Management in Business",
    label: "Strategy · TikTok",
    tall: true,
  },
  {
    src: "/uploads/projects/yt-3lJndplF3p0.jpg",
    alt: "Plusova Media Solution — Make Your Business Famous",
    label: "Branding · Growth",
    tall: false,
  },
] as const;

const METRICS = [
  { Icon: BarChart3, value: "37K+", label: "TikTok followers" },
  { Icon: Eye, value: "221K+", label: "TikTok likes" },
  { Icon: Users, value: "1K+", label: "YouTube subs" },
] as const;

export function PortfolioHero({ tiktokUrl }: PortfolioHeroProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#074452] pb-10 pt-5 text-white sm:pb-12 sm:pt-7 lg:pb-12 lg:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-28 -top-28 -z-10 h-80 w-80 rounded-full bg-gold-500/15 blur-[100px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-80 w-80 rounded-full bg-gold-500/10 blur-[100px]"
        />

        <div className="mx-auto grid w-full max-w-container grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
          {/* Left column */}
          <div className="text-center lg:col-span-5 lg:text-left">
            <div className="inline-flex items-center gap-3 lg:flex">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
                Portfolio
              </span>
              <span aria-hidden="true" className="h-px w-10 bg-gold-500/60" />
            </div>

            <h1 className="mt-3 font-heading text-[36px] font-black leading-[1.08] text-white sm:text-[48px] lg:text-[56px]">
              Our work
            </h1>
            <p className="mx-auto mt-4 max-w-md text-body text-white/80 lg:mx-0 lg:text-lg">
              Websites, branding, business lessons, and digital marketing campaigns
              crafted for Ethiopian businesses.
            </p>

            <div className="mt-7 flex justify-center lg:justify-start">
              <Button asChild variant="primary" size="lg" className="w-full rounded-full sm:w-auto">
                <a href={tiktokUrl} target="_blank" rel="noopener noreferrer">
                  See more on TikTok
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
            </div>

            <ul className="mt-8 grid grid-cols-3 divide-x divide-white/15 border-t border-white/10 pt-6">
              {METRICS.map(({ Icon, value, label }) => (
                <li
                  key={label}
                  className="flex flex-col items-center justify-center gap-1.5 px-2 text-center first:pl-0 last:pr-0 sm:flex-row sm:gap-2 sm:text-left lg:justify-start"
                >
                  <Icon className="h-5 w-5 shrink-0 text-gold-500 sm:h-6 sm:w-6" aria-hidden="true" />
                  <div>
                    <p className="font-heading text-base font-extrabold leading-none text-white sm:text-xl">
                      {value}
                    </p>
                    <p className="mt-1 text-xs text-white/65 sm:text-small">{label}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: 3 vertical real-world showcase cards */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-3 items-center gap-2.5 sm:gap-4">
              {SHOWCASE_CARDS.map((card) => (
                <a
                  key={card.src}
                  href="#portfolio-grid"
                  className={`group relative block overflow-hidden rounded-[14px] border border-white/15 bg-ink-900 shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-transform duration-300 hover:-translate-y-1 hover:border-gold-500/60 sm:rounded-[18px] ${
                    card.tall ? "aspect-[9/17] sm:aspect-[9/16]" : "aspect-[9/15] sm:aspect-[9/14.5]"
                  }`}
                >
                  <CloudinaryImage
                    src={card.src}
                    alt={card.alt}
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 32vw, 240px"
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-1/2 top-1/2 inline-flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/75 bg-black/40 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-110 sm:h-12 sm:w-12"
                  >
                    <Play className="ml-0.5 h-4 w-4 fill-current sm:h-5 sm:w-5" />
                  </span>
                  <p className="absolute inset-x-2 bottom-2 truncate text-[11px] font-bold text-white sm:inset-x-3 sm:bottom-3 sm:text-small">
                    {card.label}
                  </p>
                </a>
              ))}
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
              Our work
            </li>
          </ol>
        </nav>
      </div>
    </>
  );
}
