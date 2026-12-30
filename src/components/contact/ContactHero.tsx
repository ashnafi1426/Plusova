import Link from "next/link";
import { ArrowDown, MessageCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

interface ContactHeroProps {
  whatsappNumber: string;
  telegramHandle: string;
  imageUrl?: string;
}

export function ContactHero({
  whatsappNumber,
  telegramHandle,
  imageUrl = "/brand/plusova-yt-avatar.jpg",
}: ContactHeroProps) {
  const cleanWa = whatsappNumber.replace(/[^\d]/g, "");
  const cleanTg = telegramHandle.replace(/^@/, "");
  const waHref = `https://wa.me/${cleanWa}?text=${encodeURIComponent(
    "Hello Plusova, I would like to start a project."
  )}`;
  const tgHref = `https://t.me/${cleanTg}`;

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
          {/* Left column */}
          <div className="text-center lg:col-span-7 lg:text-left">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-500">
              Let&apos;s work together
            </p>
            <h1 className="mt-2.5 text-balance font-heading text-[34px] font-black leading-tight text-white sm:text-[46px] lg:text-[56px]">
              Start a project
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg lg:mx-0">
              Tell us about your business and what you need. We will reply with
              ideas and a clear quote.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap lg:justify-start">
              <Button
                asChild
                variant="primary"
                size="lg"
                className="w-full rounded-full px-6 sm:w-auto"
              >
                <a href="#contact-form">
                  Send a brief
                  <ArrowDown className="ml-1.5 h-4 w-4" aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full rounded-full border-white/40 bg-transparent px-6 text-white hover:border-gold-500 hover:bg-white/5 hover:text-gold-400 sm:w-auto"
              >
                <a href={waHref} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="secondary"
                size="lg"
                className="w-full rounded-full border-white/40 bg-transparent px-6 text-white hover:border-gold-500 hover:bg-white/5 hover:text-gold-400 sm:w-auto"
              >
                <a href={tgHref} target="_blank" rel="noopener noreferrer">
                  <Send className="mr-1.5 h-4 w-4" aria-hidden="true" />
                  Telegram
                </a>
              </Button>
            </div>

            <p className="mt-6 flex items-center justify-center gap-2 text-xs text-white/70 sm:text-small lg:justify-start">
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-500"
              />
              <span>Replies within 2 business hours &bull; Addis Ababa &amp; Nationwide</span>
            </p>
          </div>

          {/* Right column: Proportional square logo/studio frame */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-square w-full max-w-[240px] overflow-hidden rounded-[24px] border-2 border-gold-500/60 bg-ink-900 shadow-[0_20px_60px_rgba(92,198,214,0.18)] sm:max-w-[300px] lg:max-w-[360px]">
              <CloudinaryImage
                src={imageUrl}
                alt="Plusova Media Solution studio"
                fill
                loading="eager"
                sizes="(max-width: 640px) 240px, (max-width: 1024px) 300px, 360px"
                className="object-cover object-center"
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
              Start a project
            </li>
          </ol>
        </nav>
      </div>
    </>
  );
}
