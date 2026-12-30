import Image from "next/image";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Image
      src={isLight ? "/brand/logo-white.svg" : "/brand/logo.svg"}
      alt="Plusova Media Solution"
      width={185}
      height={48}
      priority
      className={cn("h-12 w-auto select-none", className)}
    />
  );
}

interface BrandWatermarkProps {
  className?: string;
}

export function BrandWatermark({ className }: BrandWatermarkProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("pointer-events-none select-none", className)}
    >
      <div className="relative flex items-center justify-center">
        <div className="absolute h-48 w-48 rounded-full bg-gold-500/15 blur-2xl" />
        <svg
          viewBox="0 0 180 240"
          fill="none"
          className="relative h-full w-auto"
        >
          <path
            d="M36 28H96C128 28 150 49 150 82C150 115 128 136 96 136H64V192L36 178V28Z"
            fill="#1A8CA3"
            fillOpacity="0.22"
            stroke="#2AA7BE"
            strokeOpacity="0.45"
            strokeWidth="3"
          />
          <circle
            cx="96"
            cy="78"
            r="16"
            stroke="#0A5666"
            strokeOpacity="0.65"
            strokeWidth="10"
          />
          <rect x="81" y="102" width="7" height="34" fill="#0A5666" fillOpacity="0.65" />
          <rect x="92.5" y="102" width="7" height="34" fill="#0A5666" fillOpacity="0.65" />
          <rect x="104" y="102" width="7" height="34" fill="#0A5666" fillOpacity="0.65" />
        </svg>
      </div>
    </div>
  );
}
