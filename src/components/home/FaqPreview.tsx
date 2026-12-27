import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui/section";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import type { FaqItem } from "@/types";

/** Shows the questions written for each service in Admin. */
export function FaqPreview({ items }: { items: FaqItem[] }) {
  if (items.length === 0) return null;

  return (
    <Section variant="white">
      <SectionHeading eyebrow="Have questions?" title="Frequently asked questions" />
      <div className="mx-auto mt-10 max-w-[900px] lg:mt-14">
        <ServiceFaq items={items} />
        <p className="mt-8 text-center text-body text-ink-700">
          Still have a question?{" "}
          <Link href="/contact" className="font-bold text-gold-700 underline underline-offset-4 hover:text-ink-900">
            Ask us here
          </Link>
        </p>
      </div>
    </Section>
  );
}
