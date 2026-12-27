import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/reveal";
import { PhotoDuo } from "@/components/ui/photo-duo";
import { Section } from "@/components/ui/section";

interface AboutPreviewProps {
  imageUrl: string;
  title: string;
  text: string;
  founder?: { name: string; role: string } | null;
  variant?: "white" | "muted";
  children?: ReactNode;
}

export function AboutPreview({ imageUrl, title, text, founder, variant = "muted", children }: AboutPreviewProps) {
  return (
    <Section variant={variant}>
      <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-10 lg:gap-20">
        <Reveal>
          <PhotoDuo
            back={{ src: "/brand/hero.jpg", alt: "A Key Digital videographer filming with a camera" }}
            front={{ src: imageUrl, alt: "The Key Digital Marketing team" }}
          />
        </Reveal>
        <Reveal>
          <p className="text-small font-bold uppercase tracking-[0.06em] text-gold-700">
            Welcome to Key Digital
          </p>
          <h2 className="mt-4 text-h2 text-balance text-ink-900">{title}</h2>
          <p className="mt-5 text-body text-ink-700">{text}</p>
          {children}
          <blockquote className="mt-6 border-l-[3px] border-gold-500 pl-5 text-lg italic leading-7 text-ink-700">
            Content is the new currency.
          </blockquote>
          {founder ? (
            <div className="mt-7 flex items-center gap-4">
              <span
                aria-hidden="true"
                className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-ink-900 font-heading text-xl font-bold text-gold-400"
              >
                {founder.name.slice(0, 1)}
              </span>
              <div>
                <p className="font-heading text-lg font-semibold text-ink-900">{founder.name}</p>
                <p className="text-small font-bold text-ink-700">{founder.role}</p>
              </div>
            </div>
          ) : null}
        </Reveal>
      </div>
    </Section>
  );
}
