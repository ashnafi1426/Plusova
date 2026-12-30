import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

const POINTS = [
  "Modern websites that work seamlessly on phones",
  "Memorable logos, banners, brochures and business cards",
  "TikTok, YouTube & Telegram content that grows your reach",
] as const;

/** Solid amber band with Plusova banner running off the right edge. */
export function BrandBand() {
  return (
    <section className="relative overflow-hidden bg-gold-500 text-ink-900">
      <div className="mx-auto w-full max-w-container px-4 py-12 sm:px-6 sm:py-16 lg:py-[100px]">
        <div className="md:w-[46%]">
          <p className="text-small font-bold uppercase tracking-[0.06em]">Plusova Media Solution</p>
          <h2 className="mt-4 text-h2 text-balance">Does your business need more customers online?</h2>
          <ul className="mt-6 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-body font-medium">
                <Check className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <Button asChild variant="dark" size="lg" className="mt-8 w-full sm:w-auto">
            <Link href="/portfolio">View our work</Link>
          </Button>
        </div>
      </div>
      <div className="relative ml-4 h-[240px] overflow-hidden rounded-tl-[24px] border-l-[6px] border-t-[6px] border-white/90 bg-ink-900 sm:ml-6 sm:h-[300px] sm:rounded-tl-[28px] sm:border-l-[10px] sm:border-t-[10px] md:absolute md:bottom-0 md:right-0 md:top-[60px] md:ml-0 md:h-auto md:w-[46%] lg:top-[70px]">
        <CloudinaryImage src="/brand/service-marketing.svg" alt="Plusova Media Solution — Digital marketing & social growth" fill sizes="(max-width: 768px) 100vw, 46vw" className="object-cover object-center" />
      </div>
    </section>
  );
}
