import { Globe, Megaphone, Palette, Search } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

const STEPS = [
  {
    Icon: Search,
    title: "Research",
    description: "We study your product, your customers, and your market in Ethiopia.",
  },
  {
    Icon: Palette,
    title: "Brand",
    description: "We build a look and message customers recognise and remember.",
  },
  {
    Icon: Globe,
    title: "Website",
    description: "We build a modern website where customers can easily find and reach you.",
  },
  {
    Icon: Megaphone,
    title: "Promote",
    description: "We grow your reach on TikTok, YouTube, Instagram, and Telegram.",
  },
] as const;

export function ProcessSteps() {
  return (
    <Section variant="white">
      <SectionHeading
        eyebrow="How we work"
        title="Four simple steps"
        subtitle="From studying your market to launching your brand, website, and social promotion."
      />
      <ol className="mt-8 grid grid-cols-1 gap-8 sm:mt-12 sm:grid-cols-2 sm:gap-10 lg:mt-16 lg:grid-cols-4">
        {STEPS.map(({ Icon, title, description }) => (
          <li key={title}>
            <Reveal className="text-center">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-gold-100 text-gold-800 sm:h-20 sm:w-20">
                <Icon className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-h3 text-ink-900 sm:mt-5">{title}</h3>
              <p className="mx-auto mt-2 max-w-[280px] text-body text-ink-700">{description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
