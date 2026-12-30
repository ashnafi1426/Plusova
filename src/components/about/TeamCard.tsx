import { Globe, Mail, Phone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

export interface TeamCardData {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  phone?: string | null;
  email?: string | null;
  tiktokUrl?: string | null;
  portfolioUrl?: string | null;
  telegramUrl?: string | null;
  linkedinUrl: string | null;
  instagramUrl: string | null;
}

interface TeamCardProps {
  member: TeamCardData;
}

export function TeamCard({ member }: TeamCardProps) {
  const hasSocials = Boolean(
    member.tiktokUrl ||
      member.portfolioUrl ||
      member.telegramUrl ||
      member.linkedinUrl ||
      member.instagramUrl
  );

  return (
    <Card className="overflow-hidden">
      <div className="relative aspect-[4/5] w-full bg-ink-100">
        <CloudinaryImage
          src={member.photoUrl}
          alt={member.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
          className="object-cover object-[50%_30%]"
        />
      </div>
      <CardContent className="p-6">
        <h3 className="text-h3 text-ink-900">{member.name}</h3>
        <p className="mt-1 text-small font-semibold text-gold-700">{member.role}</p>
        <p className="mt-3 text-small text-ink-700">{member.bio}</p>

        {member.phone || member.email ? (
          <div className="mt-4 space-y-1.5 border-t border-ink-100 pt-3 text-xs text-ink-700">
            {member.phone ? (
              <a
                href={`tel:${member.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 font-medium hover:text-gold-700"
              >
                <Phone className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                {member.phone}
              </a>
            ) : null}
            {member.email ? (
              <a
                href={`mailto:${member.email}`}
                className="flex items-center gap-2 break-all font-medium hover:text-gold-700"
              >
                <Mail className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                {member.email}
              </a>
            ) : null}
          </div>
        ) : null}

        {hasSocials ? (
          <div className="mt-4 flex flex-wrap gap-3 border-t border-ink-100 pt-3">
            {member.portfolioUrl ? (
              <a
                href={member.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <Globe className="h-3.5 w-3.5 text-gold-600" aria-hidden="true" />
                Portfolio
              </a>
            ) : null}
            {member.tiktokUrl ? (
              <a
                href={member.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center text-xs font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                TikTok
              </a>
            ) : null}
            {member.telegramUrl ? (
              <a
                href={member.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center text-xs font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                Telegram
              </a>
            ) : null}
            {member.linkedinUrl ? (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center text-xs font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                LinkedIn
              </a>
            ) : null}
            {member.instagramUrl ? (
              <a
                href={member.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[36px] items-center text-xs font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                Instagram
              </a>
            ) : null}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
