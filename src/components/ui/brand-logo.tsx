import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "dark" | "light";
  className?: string;
}

export function BrandLogo({ variant = "dark", className }: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        aria-hidden="true"
        viewBox="0 0 48 76"
        fill="none"
        className="h-12 w-auto shrink-0"
      >
        {/* 3-point gold crown with curved base */}
        <path
          d="M10 12L17 19L24 6L31 19L38 12L34.5 24.5C28 22.3 20 22.3 13.5 24.5L10 12Z"
          fill="#D9A441"
        />
        {/* Thick gold key ring */}
        <circle cx="24" cy="36.5" r="9.5" stroke="#D9A441" strokeWidth="6" />
        {/* Key shaft and two left-pointing teeth */}
        <rect x="21" y="45.5" width="6" height="26.5" rx="1.2" fill="#D9A441" />
        <rect x="13.5" y="54.5" width="8" height="4.2" rx="1" fill="#D9A441" />
        <rect x="13.5" y="63.5" width="8" height="4.2" rx="1" fill="#D9A441" />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[24px] font-extrabold tracking-tight",
            isLight ? "text-white" : "text-ink-900"
          )}
        >
          KEY
        </span>
        <span
          className={cn(
            "mt-0.5 whitespace-nowrap text-[12px] font-normal tracking-wide max-[359px]:text-[11px] max-[359px]:tracking-normal",
            isLight ? "text-ink-200" : "text-ink-700"
          )}
        >
          Digital Marketing
        </span>
      </span>
    </span>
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
          {/* Subtle architectural frame */}
          <rect
            x="18"
            y="38"
            width="144"
            height="164"
            rx="16"
            stroke="#D9A441"
            strokeOpacity="0.22"
            strokeWidth="1.5"
          />
          {/* 3-point gold crown with curved base */}
          <path
            d="M52 30L72 50L90 16L108 50L128 30L118 66C100 60 80 60 62 66L52 30Z"
            fill="#D9A441"
            fillOpacity="0.32"
            stroke="#D9A441"
            strokeOpacity="0.7"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Thick gold key ring */}
          <circle
            cx="90"
            cy="104"
            r="28"
            stroke="#D9A441"
            strokeOpacity="0.7"
            strokeWidth="12"
          />
          {/* Key shaft and two left-pointing teeth */}
          <rect
            x="83"
            y="132"
            width="14"
            height="82"
            rx="3"
            fill="#D9A441"
            fillOpacity="0.7"
          />
          <rect
            x="61"
            y="162"
            width="24"
            height="12"
            rx="2.5"
            fill="#D9A441"
            fillOpacity="0.7"
          />
          <rect
            x="61"
            y="188"
            width="24"
            height="12"
            rx="2.5"
            fill="#D9A441"
            fillOpacity="0.7"
          />
        </svg>
      </div>
    </div>
  );
}
