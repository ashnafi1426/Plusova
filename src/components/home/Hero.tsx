import {
  ArrowRight,
  BarChart3,
  Heart,
  Lock,
  MessageCircle,
  Music2,
  Play,
  Share2,
  Star,
  Users,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";
import { LazyVideo } from "@/components/ui/lazy-video";
import { cn } from "@/lib/utils";

interface HeroProps {
  services: Array<{ slug: string; name: string; imageUrl: string | null }>;
  /** Plays inside the middle phone on large screens. */
  videoUrl?: string | null;
}

function PhoneShell({
  src,
  videoUrl,
  isCenter = false,
  className,
  children,
}: {
  src: string;
  videoUrl?: string | null;
  isCenter?: boolean;
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "absolute aspect-[9/17] overflow-hidden rounded-[22px] border-2 border-gold-500/70 bg-[#074452] shadow-[0_0_32px_rgba(92,198,214,0.22)] ring-1 ring-gold-400/20 lg:rounded-[30px]",
        isCenter && "border-gold-400/95 shadow-[0_14px_52px_rgba(92,198,214,0.36)]",
        className
      )}
    >
      {/* Dynamic Island notch */}
      <span
        aria-hidden="true"
        className="absolute left-1/2 top-2 z-20 h-2.5 w-12 -translate-x-1/2 rounded-full bg-black/95 ring-1 ring-white/10 lg:top-2.5 lg:h-3 lg:w-16"
      />
      <CloudinaryImage
        src={src}
        alt=""
        fill
        loading="eager"
        sizes="(max-width: 1024px) 40vw, 260px"
        className="object-cover object-[50%_20%]"
      />
      {videoUrl ? (
        <LazyVideo
          src={videoUrl}
          muted
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 hidden h-full w-full object-cover lg:block"
        />
      ) : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25"
      />
      {children}
    </div>
  );
}

const FLOATING_ICONS: Array<{ Icon: LucideIcon; className: string }> = [
  { Icon: Play, className: "left-[21%] top-[2%] -rotate-6 lg:left-[23%] lg:top-[3%]" },
  { Icon: MessageCircle, className: "right-[20%] top-[3%] rotate-6 lg:right-[22%] lg:top-[4%]" },
  { Icon: Heart, className: "right-[1%] top-[34%] rotate-12 lg:right-[2%] lg:top-[36%]" },
];

const PILLARS = [
  { Icon: Video, title: "Websites", subtitle: "Modern & mobile-friendly" },
  { Icon: Users, title: "Branding", subtitle: "Logos, print & video" },
  { Icon: BarChart3, title: "Digital marketing", subtitle: "More customers, real growth" },
] as const;

const FEATURED_BRANDS = ["Websites", "Branding", "TikTok Growth", "Business Training"] as const;

export function Hero({ services, videoUrl }: HeroProps) {
  const photos = services.flatMap((s) => (s.imageUrl ? [s.imageUrl] : []));
  const left = photos[1] ?? "/uploads/projects/yt-7TkshvV4JiA.jpg";
  const right = photos[2] ?? "/uploads/projects/yt-oD7zmR7CMfw.jpg";

  return (
    <section className="relative isolate overflow-hidden bg-[#074452] text-white">
      {/* Warm golden ambient glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 -z-10 h-[520px] w-[520px] -translate-y-1/2 rounded-full bg-gold-500/15 blur-[110px] lg:right-[6%] lg:h-[620px] lg:w-[620px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-0 -z-10 h-[360px] w-[360px] rounded-full bg-gold-500/5 blur-[100px]"
      />

      <div className="mx-auto w-full max-w-container px-4 pb-8 pt-5 sm:px-6 sm:pb-10 sm:pt-7 lg:pb-10 lg:pt-7">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left column */}
          <div className="text-center lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center gap-3 lg:flex">
              <span aria-hidden="true" className="h-px w-8 bg-gold-500" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold-400 sm:text-xs">
                Plusova Media Solution · Addis Ababa
              </span>
            </div>

            <h1 className="mt-3 text-display text-balance text-white">
              We grow your{" "}
              <span className="text-gold-500">business</span> online
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-body text-white/80 lg:mx-0 lg:text-lg lg:leading-7">
              We help Ethiopian businesses reach more customers through modern
              websites, memorable branding, and digital marketing.
            </p>

            {/* Dark gold-rimmed quick-start card */}
            <form
              action="/contact"
              className="mx-auto mt-6 max-w-xl rounded-[18px] border border-gold-500/45 bg-[#053540]/90 p-5 text-left shadow-[0_0_40px_rgba(92,198,214,0.08)] backdrop-blur-md sm:p-6 lg:mx-0"
            >
              <p className="font-heading text-xl font-extrabold text-white">Get a free quote</p>
              <p className="mt-1 text-small text-white/75">
                Choose a service and tell us about your business.
              </p>
              <label htmlFor="hero-service" className="mt-4 block text-small font-bold text-white">
                What do you need?
              </label>
              <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
                <select
                  id="hero-service"
                  name="service"
                  className="h-12 w-full min-w-0 rounded-[10px] border border-white/25 bg-[#074452] px-3.5 text-body text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                >
                  {services.map((service) => (
                    <option key={service.slug} value={service.slug}>
                      {service.name}
                    </option>
                  ))}
                </select>
                <Button
                  type="submit"
                  variant="primary"
                  className="h-12 w-full shrink-0 rounded-[10px] px-6 font-bold sm:w-auto"
                >
                  Start now
                  <ArrowRight className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
              <p className="mt-3.5 flex items-center gap-1.5 text-[13px] text-white/75">
                <Lock className="h-3.5 w-3.5 shrink-0 text-gold-500" aria-hidden="true" />
                Free quote. No payment required.
              </p>
            </form>

            {/* 3 Pillars below the quote card */}
            <ul className="mx-auto mt-6 grid max-w-xl grid-cols-1 gap-4 text-left sm:grid-cols-3 lg:mx-0">
              {PILLARS.map(({ Icon, title, subtitle }) => (
                <li key={title} className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold-500/40 bg-gold-500/10 text-gold-500">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-small font-bold leading-tight text-white">{title}</p>
                    <p className="truncate text-xs text-white/65">{subtitle}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right column: Responsive mobile showcase + desktop 3-phone showcase */}
          <div className="lg:col-span-6">
            {/* Mobile & tablet clean landscape showcase (zero cropping) */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:hidden">
              <div className="relative aspect-[3/2] overflow-hidden rounded-[18px] border-2 border-gold-500/60 bg-[#053540] shadow-[0_14px_40px_rgba(92,198,214,0.2)]">
                <CloudinaryImage
                  src="/brand/service-website.svg"
                  alt="Plusova Media Solution — Website design and development"
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="relative aspect-[3/2] overflow-hidden rounded-[18px] border-2 border-gold-500/60 bg-[#053540] shadow-[0_14px_40px_rgba(92,198,214,0.2)]">
                <CloudinaryImage
                  src="/uploads/projects/yt-0-vwsvUpjbA.jpg"
                  alt="Plusova Media Solution — Business growth and digital marketing"
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>
            </div>

            {/* Desktop 3-phone showcase */}
            <div className="relative z-10 hidden h-[520px] w-full lg:block">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold-500/20 shadow-[0_0_90px_rgba(227,169,60,0.2)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-2 left-1/2 h-8 w-[76%] -translate-x-1/2 rounded-full bg-gold-500/35 blur-2xl"
            />

            {/* Left phone */}
            <PhoneShell
              src={left}
              className="bottom-4 left-[5%] z-10 w-[33%] -rotate-[8deg] lg:bottom-6 lg:left-[6%] lg:w-[195px]"
            >
              <div className="absolute inset-x-2.5 bottom-3 z-10 hidden sm:block">
                <span className="inline-block rounded-lg bg-white/95 px-2 py-1 text-[10px] font-bold leading-tight text-ink-900 shadow">
                  Behind 🔴
                  <br />
                  the scenes
                </span>
              </div>
            </PhoneShell>

            {/* Right phone */}
            <PhoneShell
              src={right}
              className="bottom-4 right-[5%] z-10 w-[33%] rotate-[8deg] lg:bottom-6 lg:right-[6%] lg:w-[195px]"
            >
              <span className="absolute left-3 top-6 z-10 hidden text-[10px] font-bold text-white/90 sm:block">
                Reels
              </span>
              <div className="absolute inset-x-2.5 bottom-3 z-10 hidden sm:block">
                <p className="text-[11px] font-bold leading-tight text-white drop-shadow">
                  Creating Bigger Stories for Ethiopia
                </p>
              </div>
            </PhoneShell>

            {/* Center phone */}
            <PhoneShell
              src="/uploads/projects/yt-0-vwsvUpjbA.jpg"
              videoUrl={videoUrl}
              isCenter
              className="bottom-2 left-1/2 z-20 w-[40%] -translate-x-1/2 lg:bottom-3 lg:w-[240px]"
            >
              <div className="absolute bottom-3 right-2.5 z-10 hidden flex-col items-center gap-2 text-white/95 sm:flex">
                <span className="flex flex-col items-center text-[9px] font-semibold">
                  <Heart className="h-4 w-4 fill-white text-white" aria-hidden="true" />
                  221K+
                </span>
                <span className="flex flex-col items-center text-[9px] font-semibold">
                  <MessageCircle className="h-4 w-4 fill-white text-white" aria-hidden="true" />
                  37K+
                </span>
                <Share2 className="h-4 w-4 text-white" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-3 bottom-3 z-10 hidden pr-8 sm:block">
                <p className="text-[11px] font-bold text-white">@plusovamedia</p>
                <p className="mt-0.5 line-clamp-2 text-[10px] leading-tight text-white/85">
                  Plusova | Ethiopia Business 📈 Grow your business
                </p>
                <p className="mt-1 flex items-center gap-1 text-[9px] text-white/75">
                  <Music2 className="h-2.5 w-2.5" aria-hidden="true" />
                  Plusova Media Solution
                </p>
              </div>
            </PhoneShell>

            {FLOATING_ICONS.map(({ Icon, className }) => (
              <span
                key={className}
                aria-hidden="true"
                className={cn(
                  "absolute z-30 inline-flex h-9 w-9 items-center justify-center rounded-[11px] bg-gradient-to-br from-gold-400 to-gold-500 text-ink-900 shadow-[0_8px_24px_rgba(92,198,214,0.45)] sm:h-11 sm:w-11 lg:h-12 lg:w-12 lg:rounded-[14px]",
                  className
                )}
              >
                <Icon className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" strokeWidth={2.2} />
              </span>
            ))}
            </div>
          </div>
        </div>

        {/* Bottom trust bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[14px] border border-gold-500/25 bg-[#053540]/90 px-4 py-4 sm:mt-10 sm:px-6 lg:flex-row">
          <p className="text-center text-small font-bold text-white lg:text-left">
            Helping Ethiopian businesses grow online
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-small font-bold tracking-wide text-white/70">
            {FEATURED_BRANDS.map((brand) => (
              <li key={brand} className="whitespace-nowrap">
                {brand}
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center justify-center gap-5 border-t border-white/10 pt-3 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <div>
              <div className="flex items-center justify-center gap-0.5 text-gold-500 lg:justify-start" aria-label="4.9 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                ))}
              </div>
              <p className="mt-0.5 text-xs text-white/70">37K+ TikTok followers</p>
            </div>
            <div className="border-l border-white/15 pl-5">
              <p className="font-heading text-lg font-extrabold leading-none text-white">221K+</p>
              <p className="mt-0.5 text-xs text-white/70">TikTok likes</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
