import type { ProofStat } from "@/types";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";

interface ProofStripProps {
  stats: ProofStat[];
  variant?: "white" | "muted";
}

export function ProofStrip({ stats, variant = "white" }: ProofStripProps) {
  if (stats.length === 0) return null;

  return (
    <Section variant={variant}>
      <SectionHeading eyebrow="Our results" title="Our track record" />
      <ul className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-6 lg:mt-14 lg:grid-cols-4">
        {stats.slice(0, 4).map((stat, idx) => (
          <li key={`${stat.label}-${idx}`}>
            <Reveal
              className={`h-full rounded-[10px] px-2.5 py-6 text-center sm:px-3 sm:py-8 lg:py-10 ${variant === "white" ? "bg-ink-50" : "bg-white shadow-soft"}`}
            >
              <p className="font-heading text-[30px] font-bold leading-none text-gold-700 sm:text-[40px] lg:text-[52px]">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="mt-2.5 text-small font-bold text-ink-900 sm:mt-3 sm:text-body">{stat.label}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
