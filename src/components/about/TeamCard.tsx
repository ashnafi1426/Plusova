import { Card, CardContent } from "@/components/ui/card";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";

export interface TeamCardData {
  id: string;
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  linkedinUrl: string | null;
  instagramUrl: string | null;
}

interface TeamCardProps {
  member: TeamCardData;
}

export function TeamCard({ member }: TeamCardProps) {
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
        <p className="mt-1 text-small font-semibold text-ink-500">{member.role}</p>
        <p className="mt-3 text-small text-ink-700">{member.bio}</p>

        {(member.linkedinUrl || member.instagramUrl) ? (
          <div className="mt-4 flex gap-3">
            {member.linkedinUrl ? (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-small font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                LinkedIn
              </a>
            ) : null}
            {member.instagramUrl ? (
              <a
                href={member.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center text-small font-semibold text-ink-900 underline underline-offset-4 hover:text-gold-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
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
