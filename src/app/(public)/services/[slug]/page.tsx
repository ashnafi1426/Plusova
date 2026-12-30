import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";
import { ServiceFaq } from "@/components/services/ServiceFaq";
import { RelatedProjectsSection } from "@/components/services/RelatedProjectsSection";
import { FinalCta } from "@/components/home/FinalCta";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";
import { getPublicServiceBySlug, listPublicServices } from "@/server/services";
import type { FaqItem } from "@/types";

export const revalidate = 3600;

export async function generateStaticParams() {
  const services = await listPublicServices().catch(() => []);
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublicServiceBySlug(slug);
  if (!service) {
    return buildMetadata({
      title: "Service not found",
      description: "The requested service could not be found.",
      path: `/services/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: service.name,
    description: service.shortDescription.slice(0, 158),
    path: `/services/${service.slug}`,
  });
}

const HOW_IT_WORKS = [
  { step: "1", title: "Discovery call", detail: "Align on your goals, offer, and target audience." },
  { step: "2", title: "Plan & script", detail: "We map out the monthly calendar, hooks, or ad structure." },
  { step: "3", title: "Produce & launch", detail: "We shoot, edit, design, and launch campaigns." },
  { step: "4", title: "Measure & refine", detail: "Review results monthly and double down on what converts." },
];

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [service, settings] = await Promise.all([
    getPublicServiceBySlug(slug),
    getSiteSettings(),
  ]);

  if (!service) {
    notFound();
  }

  const faqItems = Array.isArray(service.faq)
    ? (service.faq as unknown as FaqItem[])
    : [];

  const relatedProjects = service.projects.map((ps) => ps.project);

  return (
    <>
      <Section variant="white">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: service.name },
          ]}
        />

        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          <div className={service.videoUrl || service.imageUrl ? "lg:col-span-6" : "max-w-3xl lg:col-span-12"}>
            {service.startingPrice ? (
              <Badge variant="goldMuted" className="mb-3 whitespace-normal text-left">
                {service.startingPrice}
              </Badge>
            ) : null}
            <h1 className="text-h1 text-balance text-ink-900">{service.name}</h1>
            <p className="mt-4 text-body leading-relaxed text-ink-700">{service.description}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <Link href={`/contact?service=${service.slug}`}>Get a quote</Link>
              </Button>
              <Button asChild variant="secondary" size="lg" className="w-full sm:w-auto">
                <Link href="/portfolio">See client work</Link>
              </Button>
            </div>
          </div>

          {service.videoUrl ? (
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-card border border-ink-200 bg-black shadow-soft">
                <video
                  src={service.videoUrl}
                  poster={service.imageUrl ?? undefined}
                  preload="metadata"
                  controls
                  playsInline
                  muted
                  loop
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          ) : service.imageUrl ? (
            <div className="lg:col-span-6">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[20px] border border-ink-200 bg-ink-50 shadow-soft">
                <CloudinaryImage
                  src={service.imageUrl}
                  alt={service.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          ) : null}
        </div>
      </Section>

      <Section variant="muted">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
          <div className="rounded-card border border-ink-200 bg-white p-6 shadow-soft sm:p-8">
            <h2 className="text-h2 text-ink-900">What is included</h2>
            <ul className="mt-6 space-y-3">
              {service.includedItems.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-body text-ink-700">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-gold-600" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col justify-between rounded-card border border-ink-200 bg-white p-6 shadow-soft sm:p-8">
            <div>
              <h2 className="text-h2 text-ink-900">Who it is for</h2>
              <p className="mt-4 text-body text-ink-700">{service.audience}</p>
            </div>

            <div className="mt-8 border-t border-ink-200 pt-6">
              <h3 className="text-h3 text-ink-900">How it works</h3>
              <ol className="mt-4 space-y-3">
                {HOW_IT_WORKS.map((item) => (
                  <li key={item.step} className="flex items-start gap-3">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill bg-gold-500 text-xs font-bold text-ink-900">
                      {item.step}
                    </span>
                    <div>
                      <span className="font-bold text-ink-900">{item.title}: </span>
                      <span className="text-small text-ink-700">{item.detail}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </Section>

      {relatedProjects.length > 0 ? (
        <Section variant="white">
          <SectionHeading
            title="Related client work"
            subtitle={`Campaigns where we delivered ${service.name.toLowerCase()}.`}
          />
          <div className="mt-8">
            <RelatedProjectsSection projects={relatedProjects} />
          </div>
        </Section>
      ) : null}

      {faqItems.length > 0 ? (
        <Section variant={relatedProjects.length > 0 ? "muted" : "white"}>
          <SectionHeading
            title="Common questions"
          />
          <div className="mx-auto mt-10 max-w-[900px]">
            <ServiceFaq items={faqItems} />
          </div>
        </Section>
      ) : null}

      <FinalCta settings={settings} />
    </>
  );
}
