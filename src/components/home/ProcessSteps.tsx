import { CalendarCheck, Camera, ChartNoAxesCombined, MessagesSquare } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

const STEPS = [
  {
    Icon: MessagesSquare,
    title: "We talk",
    description: "A free call about your business, your customers and what you want more of.",
  },
  {
    Icon: CalendarCheck,
    title: "We plan",
    description: "You get video ideas, scripts and a content calendar to approve.",
  },
  {
    Icon: Camera,
    title: "We film and post",
    description: "Our crew comes to you, shoots, edits and publishes on schedule.",
  },
  {
    Icon: ChartNoAxesCombined,
    title: "We report",
    description: "Each month you see what worked and what we will do next.",
  },
] as const;

export function ProcessSteps() {
  return (
    <Section variant="white">
      <SectionHeading
        eyebrow="How we work"
        title="Four simple steps"
        subtitle="You always know what happens next, from the first call to the monthly report."
      />
      <ol className="mt-12 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
        {STEPS.map(({ Icon, title, description }) => (
          <li key={title}>
            <Reveal className="text-center">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gold-100 text-gold-800">
                <Icon className="h-9 w-9" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-h3 text-ink-900">{title}</h3>
              <p className="mx-auto mt-2 max-w-[260px] text-body text-ink-700">{description}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </Section>
  );
}
