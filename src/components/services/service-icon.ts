import { Clapperboard, Globe, MapPin, Palette, Share2, Sparkles, TrendingUp, Video, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = { Share2, Video, TrendingUp, Palette, Globe };

/** Several services share the general "Video" icon from Admin, so tell those apart by service. */
const VIDEO_ICONS: Record<string, LucideIcon> = {
  "commercial-and-brand-video": Clapperboard,
  "on-location-filming": MapPin,
};

export function getServiceIcon(slug: string, iconName: string): LucideIcon {
  return (iconName === "Video" ? VIDEO_ICONS[slug] : undefined) ?? ICONS[iconName] ?? Sparkles;
}
