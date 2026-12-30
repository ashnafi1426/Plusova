import { Clock, Mail, MapPin, MessageCircle, Phone, Send, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { OpeningHour } from "@/types";

interface ContactDetailsProps {
  phonePrimary: string;
  phoneSecondary: string;
  email: string;
  whatsappNumber: string;
  telegramHandle: string;
  address: string;
  openingHours: OpeningHour[];
  facebookUrl: string;
  tiktokUrl: string;
  instagramUrl: string;
}

export function ContactDetails({
  phonePrimary,
  phoneSecondary,
  email,
  whatsappNumber,
  telegramHandle,
  address,
  openingHours,
  tiktokUrl,
}: ContactDetailsProps) {
  const cleanWa = whatsappNumber.replace(/[^\d]/g, "");
  const cleanTg = telegramHandle.replace(/^@/, "");
  const waText = encodeURIComponent("Hello Plusova, I would like to ask about...");

  return (
    <div className="min-w-0 space-y-6 rounded-card border border-ink-200 bg-gold-50/70 p-4 sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-gold-700">
          Let&apos;s Talk
        </p>
        <h2 className="mt-1 text-h2 text-ink-900">Get in touch directly</h2>
      </div>

      <div className="space-y-4 text-small text-ink-700">
        <div className="flex items-start gap-3">
          <Phone className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <div className="flex flex-col items-start">
            <span className="text-xs uppercase tracking-wider text-ink-500">Call Us</span>
            <a
              href={`tel:${phonePrimary.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[40px] items-center text-body font-semibold text-ink-900 hover:text-gold-700 hover:underline"
            >
              {phonePrimary}
            </a>
            <span className="mt-2 text-xs uppercase tracking-wider text-ink-500">
              Also Reach Us
            </span>
            <a
              href={`tel:${phoneSecondary.replace(/\s+/g, "")}`}
              className="inline-flex min-h-[40px] items-center text-body font-semibold text-ink-900 hover:text-gold-700 hover:underline"
            >
              {phoneSecondary}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Mail className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <div>
            <span className="block text-xs uppercase tracking-wider text-ink-500">Email</span>
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-[40px] items-center break-all text-body font-semibold text-ink-900 hover:text-gold-700 hover:underline"
            >
              {email}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Send className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <div>
            <span className="block text-xs uppercase tracking-wider text-ink-500">
              Telegram
            </span>
            <a
              href={`https://t.me/${cleanTg}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center text-body font-semibold text-ink-900 hover:text-gold-700 hover:underline"
            >
              {telegramHandle}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Video className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <div>
            <span className="block text-xs uppercase tracking-wider text-ink-500">
              TikTok
            </span>
            <a
              href={tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[40px] items-center text-body font-semibold text-ink-900 hover:text-gold-700 hover:underline"
            >
              {tiktokUrl.match(/@[^/?]+/)?.[0] ?? "TikTok"}
            </a>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <MapPin className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <p className="text-ink-900">{address}</p>
        </div>

        <div className="flex items-start gap-3">
          <Clock className="mt-1 h-4 w-4 shrink-0 text-gold-600" aria-hidden="true" />
          <ul className="space-y-1">
            {openingHours.map((row, idx) => (
              <li key={idx}>
                <span className="font-medium text-ink-900">{row.days}:</span>{" "}
                {row.hours}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
        <Button asChild variant="secondary" size="md" className="w-full">
          <a
            href={`https://wa.me/${cleanWa}?text=${waText}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MessageCircle className="h-4 w-4 text-[#25D366]" aria-hidden="true" />
            Chat on WhatsApp
          </a>
        </Button>
        <Button asChild variant="secondary" size="md" className="w-full">
          <a
            href={`https://t.me/${cleanTg}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Send className="h-4 w-4 text-[#229ED9]" aria-hidden="true" />
            Message on Telegram
          </a>
        </Button>
      </div>
    </div>
  );
}
