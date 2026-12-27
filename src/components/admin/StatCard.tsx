import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type StatTone = "gold" | "emerald" | "blue" | "violet";

interface StatCardProps {
  label: string;
  value: string | number;
  hint?: string;
  Icon?: LucideIcon;
  tone?: StatTone;
}

const TONE_CLASSES: Record<
  StatTone,
  { value: string; badgeBg: string; iconColor: string }
> = {
  gold: {
    value: "text-gold-700",
    badgeBg: "bg-gold-50",
    iconColor: "text-gold-600",
  },
  emerald: {
    value: "text-emerald-600",
    badgeBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  blue: {
    value: "text-blue-600",
    badgeBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  violet: {
    value: "text-indigo-600",
    badgeBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
};

export function StatCard({
  label,
  value,
  hint,
  Icon,
  tone = "blue",
}: StatCardProps) {
  const styles = TONE_CLASSES[tone];

  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl border border-ink-200/70 bg-white p-5 shadow-xs transition-shadow hover:shadow-soft">
      <div className="min-w-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-ink-500">
          {label}
        </p>
        <p className={cn("mt-1.5 text-2xl font-extrabold tracking-tight", styles.value)}>
          {value}
        </p>
        {hint ? <p className="mt-1 text-xs text-ink-500">{hint}</p> : null}
      </div>

      {Icon ? (
        <div
          className={cn(
            "inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl",
            styles.badgeBg
          )}
        >
          <Icon className={cn("h-5 w-5", styles.iconColor)} aria-hidden="true" />
        </div>
      ) : null}
    </div>
  );
}
