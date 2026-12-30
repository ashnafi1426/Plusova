import type { ReactNode } from "react";
import { Building2 } from "lucide-react";

interface AdminPageHeaderProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function AdminPageHeader({
  title,
  description,
  action,
}: AdminPageHeaderProps) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-200/70 bg-white p-5 shadow-xs sm:p-6">
      <div className="space-y-1">
        <div className="flex flex-wrap items-center gap-2.5">
          <h1 className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">
            {title}
          </h1>
          <span className="inline-flex items-center gap-1 rounded-full bg-gold-50 px-2.5 py-0.5 text-xs font-semibold text-gold-700">
            <Building2 className="h-3 w-3" aria-hidden="true" />
            Plusova Media Solution
          </span>
        </div>
        <p className="text-small text-ink-500">{description}</p>
      </div>

      {action ? <div className="flex flex-wrap items-center gap-2">{action}</div> : null}
    </div>
  );
}
