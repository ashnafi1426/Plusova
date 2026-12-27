import { BarChart3, MapPin, MessageCircle, Video } from "lucide-react";

const VALUES = [
  {
    title: "Local market knowledge",
    description:
      "We know how buyers in Kombolcha and across Ethiopia search, scroll, and shop. Every video speaks their language.",
    Icon: MapPin,
  },
  {
    title: "Short videos that convert",
    description:
      "We script, shoot, and edit vertical Reels and TikToks designed to bring walk-ins and DMs, not just empty likes.",
    Icon: Video,
  },
  {
    title: "Clear monthly reporting",
    description:
      "You always know where your budget goes with plain-English reports tracking reach, leads, and sales.",
    Icon: BarChart3,
  },
  {
    title: "Direct WhatsApp & Telegram support",
    description:
      "No slow tickets or agency layers. Message your team directly whenever you want to launch an offer.",
    Icon: MessageCircle,
  },
] as const;

export function ValuesList() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {VALUES.map((val) => {
        const Icon = val.Icon;
        return (
          <div
            key={val.title}
            className="flex items-start gap-4 rounded-card border border-ink-200 bg-white p-6 shadow-soft"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-card bg-gold-100 text-gold-700">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="text-body font-bold text-ink-900">{val.title}</h3>
              <p className="mt-1.5 text-small text-ink-700">{val.description}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
