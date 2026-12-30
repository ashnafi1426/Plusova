import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading } from "@/components/ui/section";
import { getServiceIcon } from "@/components/services/service-icon";

interface ServicePreviewData {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  startingPrice: string | null;
  iconName: string;
}

export function ServicesPreview({ services }: { services: ServicePreviewData[] }) {
  if (services.length === 0) return null;

  return (
    <Section variant="white">
      <SectionHeading
        eyebrow="Explore our services"
        title="Services built to grow your business"
        subtitle="Pick one service or combine several, to fit what your business needs."
      />
      <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:mt-12 sm:gap-y-10 md:grid-cols-2 md:gap-x-10 lg:mt-16 lg:gap-x-16 lg:gap-y-14">
        {services.slice(0, 8).map((service) => {
          const Icon = getServiceIcon(service.slug, service.iconName);
          return (
            <li key={service.id}>
              <Reveal>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex gap-4 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-4 sm:gap-6"
                >
                  <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[14px] bg-gold-100 text-gold-800 transition-colors group-hover:bg-gold-500 group-hover:text-ink-900 sm:h-16 sm:w-16 sm:rounded-[16px]">
                    <Icon className="h-6 w-6 sm:h-8 sm:w-8" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span>
                    <h3 className="text-h3 text-ink-900 group-hover:text-gold-700">{service.name}</h3>
                    <span className="mt-1.5 block text-body text-ink-700">{service.shortDescription}</span>
                    {service.startingPrice ? (
                      <span className="mt-2 block text-small font-bold text-ink-900">{service.startingPrice}</span>
                    ) : null}
                  </span>
                </Link>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
