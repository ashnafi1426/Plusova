import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

const POINTS = [
  "Vertical 9:16 video, framed for TikTok and Reels",
  "Scripts and hooks planned before we start filming",
  "One crew for shooting, editing and posting",
] as const;

/** Solid gold band with a photo running off the right edge. */
export function BrandBand() {
  return (
    <section className="relative overflow-hidden bg-gold-500 text-ink-900">
      <div className="mx-auto w-full max-w-container px-4 py-16 sm:px-6 lg:py-[100px]">
        <div className="md:w-[46%]">
          <p className="text-small font-bold uppercase tracking-[0.06em]">Made for the phone</p>
          <h2 className="mt-4 text-h2 text-balance">Get seen with videos people actually watch</h2>
          <ul className="mt-6 space-y-3">
            {POINTS.map((point) => (
              <li key={point} className="flex gap-3 text-body font-medium">
                <Check className="mt-1 h-5 w-5 shrink-0" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
          <Button asChild variant="dark" size="lg" className="mt-8">
            <Link href="/portfolio">View our work</Link>
          </Button>
        </div>
      </div>
      <div className="relative ml-4 h-[300px] overflow-hidden rounded-tl-[28px] border-l-[10px] border-t-[10px] border-white/90 bg-ink-900 sm:ml-6 md:absolute md:bottom-0 md:right-0 md:top-[60px] md:ml-0 md:h-auto md:w-[46%] lg:top-[70px]">
        <CloudinaryImage src="/brand/band.jpg" alt="Key Digital crew member filming in a branded hoodie" fill sizes="(max-width: 768px) 100vw, 46vw" className="object-cover object-[50%_22%]" />
      </div>
    </section>
  );
}
