import Link from "next/link";
import { ArrowRight, Heart, MessageCircle, Play, ThumbsUp, TrendingUp, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";
import { LazyVideo } from "@/components/ui/lazy-video";
import { cn } from "@/lib/utils";

interface HeroProps {
  services: Array<{ slug: string; name: string; imageUrl: string | null }>;
  /** Plays inside the middle phone on large screens. */
  videoUrl?: string | null;
}

function Phone({ src, videoUrl, className }: { src: string; videoUrl?: string | null; className?: string }) {
  return (
    <div
      className={cn(
        "absolute aspect-[9/18] overflow-hidden rounded-[22px] border-[5px] border-ink-900 bg-ink-900 shadow-[0_2px_16px_rgba(0,0,0,0.35)] ring-1 ring-white/30 lg:rounded-[32px] lg:border-[7px]",
        className
      )}
    >
      <CloudinaryImage src={src} alt="" fill priority sizes="(max-width: 1024px) 40vw, 250px" className="object-cover object-[50%_20%]" />
      {videoUrl ? (
        <LazyVideo
          src={videoUrl}
          muted
          aria-hidden="true"
          tabIndex={-1}
          className="absolute inset-0 hidden h-full w-full object-cover lg:block"
        />
      ) : null}
    </div>
  );
}

const FLOATING_ICONS: Array<{ Icon: LucideIcon; className: string }> = [
  { Icon: Heart, className: "left-[2%] top-[14%] bg-white text-gold-700 -rotate-12" },
  { Icon: ThumbsUp, className: "right-[1%] top-[10%] bg-gold-500 text-ink-900 rotate-12" },
  { Icon: Play, className: "left-[23%] top-0 bg-gold-500 text-ink-900 rotate-6" },
  { Icon: MessageCircle, className: "right-[24%] top-[3%] bg-white text-gold-700 -rotate-6" },
  { Icon: TrendingUp, className: "right-0 bottom-[16%] bg-white text-gold-700 -rotate-6" },
];

export function Hero({ services, videoUrl }: HeroProps) {
  const photos = services.flatMap((s) => (s.imageUrl ? [s.imageUrl] : []));
  const left = photos[3] ?? "/brand/band.jpg";
  const right = photos[4] ?? "/brand/band.jpg";

  return (
    <section className="relative isolate overflow-hidden bg-ink-900 text-white">
      <CloudinaryImage src="/brand/hero-bg.jpg" alt="" fill priority sizes="100vw" className="-z-10 object-cover object-[50%_35%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-ink-900/90 via-ink-900/75 to-ink-900/55" />

      <div className="mx-auto grid w-full max-w-container grid-cols-1 items-center gap-10 px-4 pt-12 sm:px-6 lg:min-h-[660px] lg:grid-cols-12 lg:gap-8 lg:pt-10">
        <div className="text-center lg:col-span-6 lg:pb-24 lg:text-left xl:col-span-5">
          <h1 className="text-display text-balance text-white">
            We turn views into real customers for Ethiopian brands
          </h1>
          <p className="mt-4 text-body text-white/90 lg:text-xl lg:leading-8">
            We plan, film, edit and post the TikTok and Instagram videos that get
            your business noticed.
          </p>

          {/* Glass quick-start card */}
          <form
            action="/contact"
            className="mx-auto mt-7 max-w-xl rounded-[20px] border border-white/30 bg-ink-900/55 p-5 text-left shadow-[0_20px_50px_rgba(0,0,0,0.3)] backdrop-blur-md sm:p-6"
          >
            <p className="font-heading text-xl font-extrabold">Get a free quote</p>
            <p className="mt-1 text-small text-white/90">Choose a service and tell us about your business.</p>
            <label htmlFor="hero-service" className="mt-4 block text-small font-bold">
              What do you need?
            </label>
            <div className="mt-2 flex flex-col gap-2.5 sm:flex-row">
              <select
                id="hero-service"
                name="service"
                className="h-12 w-full min-w-0 rounded-[10px] border border-white/45 bg-ink-900/70 px-3 text-body text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                {services.map((service) => (
                  <option key={service.slug} value={service.slug}>
                    {service.name}
                  </option>
                ))}
              </select>
              <Button type="submit" variant="primary" className="shrink-0 rounded-[10px]">
                Start now
              </Button>
            </div>
            <p className="mt-3 text-[13px] text-white/90">Free quote. No payment required.</p>
          </form>

          <Link
            href="/services"
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 text-body font-bold text-white underline underline-offset-4 hover:text-gold-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            Explore our services
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Our own footage in phone frames, overlapping the curved edge */}
        <div className="relative z-10 mx-auto h-[330px] w-full max-w-[420px] sm:h-[420px] sm:max-w-[520px] lg:col-span-6 lg:h-[600px] lg:max-w-none lg:self-end xl:col-span-7">
          <Phone src={left} className="bottom-6 left-[6%] w-[31%] -rotate-[9deg] lg:bottom-10 lg:left-[7%] lg:w-[215px]" />
          <Phone src={right} className="bottom-6 right-[6%] w-[31%] rotate-[9deg] lg:bottom-10 lg:right-[7%] lg:w-[215px]" />
          <Phone
            src="/brand/hero.jpg"
            videoUrl={videoUrl}
            className="bottom-3 left-1/2 w-[38%] -translate-x-1/2 lg:bottom-5 lg:w-[262px]"
          />
          {FLOATING_ICONS.map(({ Icon, className }) => (
            <span
              key={className}
              aria-hidden="true"
              className={cn(
                "absolute inline-flex h-11 w-11 items-center justify-center rounded-[12px] shadow-[0_10px_24px_rgba(0,0,0,0.35)] lg:h-14 lg:w-14 lg:rounded-[16px]",
                className
              )}
            >
              <Icon className="h-5 w-5 lg:h-7 lg:w-7" />
            </span>
          ))}
        </div>
      </div>

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px h-8 w-full fill-white lg:h-[60px]"
      >
        <path d="M0 60V36Q720 -24 1440 36V60Z" />
      </svg>
    </section>
  );
}
