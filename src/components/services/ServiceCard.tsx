import Link from "next/link";
import {
  ArrowUpRight,
  Globe,
  Palette,
  Share2,
  Sparkles,
  TrendingUp,
  Video,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const ICON_MAP: Record<string, LucideIcon> = {
  Share2,
  Video,
  TrendingUp,
  Palette,
  Globe,
};

export interface ServiceCardData {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  startingPrice: string | null;
  iconName: string;
}

interface ServiceCardProps {
  service: ServiceCardData;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const Icon = ICON_MAP[service.iconName] ?? Sparkles;

  return (
    <Card className="group flex h-full flex-col justify-between transition-colors hover:border-gold-500">
      <CardHeader>
        <div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-card bg-gold-100 text-ink-900">
          <Icon className="h-6 w-6" aria-hidden="true" />
        </div>
        <CardTitle>{service.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-between gap-4">
        <p className="text-small text-ink-700">{service.shortDescription}</p>
        <div className="flex items-center justify-between border-t border-ink-200 pt-4">
          {service.startingPrice ? (
            <span className="text-small font-semibold text-ink-900">
              {service.startingPrice}
            </span>
          ) : (
            <span className="text-small font-semibold text-ink-700">Custom quote</span>
          )}
          <Link
            href={`/services/${service.slug}`}
            className="inline-flex min-h-[44px] items-center gap-1 text-small font-semibold text-ink-900 transition-colors group-hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            Learn more
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
