"use client";

import type { Industry } from "@prisma/client";
import { INDUSTRY_LABELS } from "@/lib/seo";
import { cn } from "@/lib/utils";

export interface ServiceFilterOption {
  slug: string;
  name: string;
}

interface PortfolioFiltersProps {
  selectedIndustry: Industry | "";
  selectedService: string;
  availableIndustries?: Industry[];
  services: ServiceFilterOption[];
  onIndustryChange: (industry: Industry | "") => void;
  onServiceChange: (serviceSlug: string) => void;
  onClear: () => void;
}

const INDUSTRIES = Object.entries(INDUSTRY_LABELS) as Array<[Industry, string]>;

export function PortfolioFilters({
  selectedIndustry,
  selectedService,
  availableIndustries,
  services,
  onIndustryChange,
  onServiceChange,
  onClear,
}: PortfolioFiltersProps) {
  const hasFilters = Boolean(selectedIndustry || selectedService);
  const visibleIndustries =
    availableIndustries && availableIndustries.length > 0
      ? INDUSTRIES.filter(
          ([key]) => availableIndustries.includes(key) || selectedIndustry === key
        )
      : INDUSTRIES;

  return (
    <div className="space-y-4 border-b border-ink-200 pb-6">
      {/* Primary Industry Pills */}
      <div
        className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
        role="group"
        aria-label="Industry filters"
      >
        <button
          type="button"
          onClick={() => onIndustryChange("")}
          aria-pressed={selectedIndustry === ""}
          className={cn(
            "inline-flex min-h-[40px] shrink-0 items-center rounded-full px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 sm:min-h-[44px] sm:px-5 sm:text-small",
            selectedIndustry === ""
              ? "bg-gold-500 text-ink-900"
              : "border border-ink-200 bg-white text-ink-700 hover:border-ink-900"
          )}
        >
          All work
        </button>
        {visibleIndustries.map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => onIndustryChange(selectedIndustry === key ? "" : key)}
            aria-pressed={selectedIndustry === key}
            className={cn(
              "inline-flex min-h-[40px] shrink-0 items-center rounded-full px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 sm:min-h-[44px] sm:px-4 sm:text-small",
              selectedIndustry === key
                ? "bg-gold-500 text-ink-900"
                : "border border-ink-200 bg-white text-ink-700 hover:border-ink-900"
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Secondary Service Tags */}
      {services.length > 0 ? (
        <div
          className="-mx-4 flex flex-nowrap items-center gap-2 overflow-x-auto px-4 pb-1.5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
          role="group"
          aria-label="Service filters"
        >
          <button
            type="button"
            onClick={() => onServiceChange("")}
            aria-pressed={selectedService === ""}
            className={cn(
              "inline-flex min-h-[40px] shrink-0 items-center rounded-full border px-4 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 sm:min-h-[44px]",
              selectedService === ""
                ? "border-gold-400 bg-gold-50 text-ink-900"
                : "border-ink-200 bg-white text-ink-700 hover:border-ink-500"
            )}
          >
            All Services
          </button>
          {services.map((svc) => (
            <button
              key={svc.slug}
              type="button"
              onClick={() =>
                onServiceChange(selectedService === svc.slug ? "" : svc.slug)
              }
              aria-pressed={selectedService === svc.slug}
              className={cn(
                "inline-flex min-h-[40px] shrink-0 items-center rounded-full border px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 sm:min-h-[44px]",
                selectedService === svc.slug
                  ? "border-ink-900 bg-ink-900 text-white"
                  : "border-ink-200 bg-white text-ink-700 hover:border-ink-500"
              )}
            >
              {svc.name}
            </button>
          ))}
          {hasFilters ? (
            <button
              type="button"
              onClick={onClear}
              className="inline-flex min-h-[44px] items-center px-2 text-xs font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            >
              Clear filters
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
