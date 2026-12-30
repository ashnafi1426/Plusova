import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  MapPin,
  Play,
  Star,
  Target,
  Users,
  Video,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

interface AboutHeroProps {
  imageUrl?: string;
}

const STATS = [
  { Icon: Users, value: "37K+", label: "TikTok followers" },
  { Icon: Star, value: "221K+", label: "TikTok likes" },
  { Icon: Play, value: "1K+", label: "YouTube subscribers" },
  { Icon: BarChart3, value: "1.2K+", label: "Telegram members" },
] as const;

const PILLARS = [
  {
    Icon: Target,
    title: "Our mission",
    description:
      "To help Ethiopian businesses reach more customers through websites, branding, and digital marketing.",
  },
  {
    Icon: Video,
    title: "What we do",
    description:
      "We build modern websites, craft memorable brand identities, and grow your audience on TikTok and YouTube.",
  },
  {
    Icon: Users,
    title: "Why choose us",
    description:
      "We understand the Ethiopian market in Addis Ababa and deliver practical, results-driven solutions.",
  },
] as const;

const PROCESS = [
  {
    step: "1",
    title: "Research",
    description: "We study your product, your customers, and your market.",
  },
  {
    step: "2",
    title: "Brand",
    description: "We build a look and message customers recognise and trust.",
  },
  {
    step: "3",
    title: "Website",
    description: "We create a modern website where customers can find and contact you.",
  },
  {
    step: "4",
    title: "Promote",
    description: "We grow your reach across TikTok, YouTube, Instagram, and Telegram.",
  },
] as const;

export function AboutHero({
  imageUrl = "/brand/plusova-yt-banner.jpg",
}: AboutHeroProps) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-[#074452] pb-10 pt-5 text-white sm:pb-12 sm:pt-7 lg:pb-12 lg:pt-8">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-1/3 -z-10 h-80 w-80 rounded-full bg-gold-500/10 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[6%] top-12 -z-10 h-96 w-96 rounded-full bg-gold-500/15 blur-[110px]"
        />

        <div className="mx-auto w-full max-w-container space-y-8 px-4 sm:space-y-10 sm:px-6">
          {/* Top Hero Split */}
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="text-center lg:col-span-6 lg:text-left">
              <div className="inline-flex items-center gap-3 lg:flex">
                <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  About Us
                </span>
              </div>

              <h1 className="mt-3 font-heading text-[38px] font-black leading-[1.06] text-white sm:text-[50px] lg:text-[58px]">
                Who <span className="text-gold-500">we are</span>
              </h1>
              <p className="mx-auto mt-4 max-w-xl text-body text-white/80 lg:mx-0 lg:text-lg">
                A media, web, and marketing team in Addis Ababa helping Ethiopian businesses
                reach more customers online.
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
                  className="w-full rounded-[10px] border-gold-500/50 bg-transparent text-white hover:border-gold-400 hover:bg-white/5 hover:text-gold-400 sm:w-auto"
                >
                  <Link href="/portfolio">
                    See our work
                    <Play className="ml-1.5 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>

            {/* Framed team photo with gold border and Addis Ababa pill */}
            <div className="lg:col-span-6">
              <div className="relative mx-auto max-w-[480px]">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] border-2 border-gold-500/80 bg-ink-900 shadow-[0_20px_60px_rgba(92,198,214,0.2)]">
                  <CloudinaryImage
                    src={imageUrl}
                    alt="Plusova Media Solution — Addis Ababa"
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, 480px"
                    className="object-cover object-[50%_38%]"
                  />
                </div>
                <div className="absolute -bottom-3 right-3 z-10 inline-flex items-center gap-2 rounded-full border border-gold-500/60 bg-[#053540]/95 px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg backdrop-blur-md sm:right-4 sm:px-4 sm:py-2 sm:text-small">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-gold-500" aria-hidden="true" />
                  <span>Made in Addis Ababa 🇪🇹</span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Stat Strip */}
          <ul className="grid grid-cols-2 gap-4 rounded-[14px] border border-gold-500/25 bg-[#053540]/90 p-4 sm:p-5 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
            {STATS.map(({ Icon, value, label }) => (
              <li key={label} className="flex items-center gap-3 lg:justify-center lg:px-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-gold-500/10 text-gold-500 sm:h-11 sm:w-11">
                  <Icon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="font-heading text-lg font-extrabold leading-none text-white sm:text-xl">
                    {value}
                  </p>
                  <p className="mt-1 truncate text-xs text-white/70 sm:text-small">{label}</p>
                </div>
              </li>
            ))}
          </ul>

          {/* 3-Card Mission / What We Do / Why Choose Us */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3 lg:gap-6">
            {PILLARS.map(({ Icon, title, description }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-[14px] border border-gold-500/25 bg-[#121214]/90 p-5 sm:p-6"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-gold-500/50 bg-gold-500/10 text-gold-500">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-heading text-lg font-bold text-white">{title}</h2>
                  <p className="mt-1.5 text-small leading-relaxed text-white/75">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* 4-Step Process Strip */}
          <div className="grid grid-cols-1 items-start gap-6 border-t border-white/10 pt-8 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
                <span className="text-xs font-bold uppercase tracking-[0.18em] text-gold-400">
                  Our Process
                </span>
              </div>
              <h2 className="mt-2 font-heading text-2xl font-extrabold leading-tight text-white">
                A simple process.
                <span className="block text-gold-500">Real results.</span>
              </h2>
            </div>

            <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4 lg:gap-6">
              {PROCESS.map(({ step, title, description }) => (
                <li key={step} className="space-y-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-gold-500/70 bg-gold-500/10 font-heading text-small font-bold text-gold-400">
                    {step}
                  </span>
                  <h3 className="font-heading text-base font-bold text-white">{title}</h3>
                  <p className="text-xs leading-relaxed text-white/70 sm:text-small">
                    {description}
                  </p>
                </li>
              ))}
            </ol>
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
              Who we are
            </li>
          </ol>
        </nav>
      </div>
    </>
  );
}
