import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Section } from "@/components/ui/section";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCta } from "@/components/home/FinalCta";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";
import { ServiceVisualMockup } from "@/components/services/ServiceVisualMockup";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { buildMetadata } from "@/lib/seo";
import { getSiteSettings } from "@/lib/site";
import { listPublicServices } from "@/server/services";
import { cn } from "@/lib/utils";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Our Services",
  description:
    "Social media management, commercial video production, on-location filming, gimbal video, and post-production for Ethiopian brands.",
  path: "/services",
});

const COMPARISON_FEATURES = [
  "Strategy & Creative Briefing",
  "Content Production",
  "Video Shooting & Editing",
  "Posting & Community Management",
  "Monthly Performance Reporting",
] as const;

function hasFeature(slug: string, feature: (typeof COMPARISON_FEATURES)[number]): boolean {
  if (slug === "full-package") return true;
  if (feature === "Strategy & Creative Briefing") return true;
  if (feature === "Content Production") {
    return [
      "commercial-and-brand-video",
      "on-location-filming",
      "social-media-management",
      "gimbal-and-stabilized-video",
    ].includes(slug);
  }
  if (feature === "Video Shooting & Editing") {
    return [
      "commercial-and-brand-video",
      "on-location-filming",
      "gimbal-and-stabilized-video",
      "video-editing-and-post-production",
    ].includes(slug);
  }
  if (feature === "Posting & Community Management") {
    return slug === "social-media-management";
  }
  if (feature === "Monthly Performance Reporting") {
    return ["social-media-management", "commercial-and-brand-video"].includes(slug);
  }
  return false;
}

const PLAN_STEPS = [
  {
    title: "Discovery & Audit",
    description:
      "We evaluate your brand, current presence, and growth opportunities.",
  },
  {
    title: "Custom Plan & Production",
    description:
      "We map out content and launch multi-channel creative tailored to your goals.",
  },
  {
    title: "Launch, Track & Scale",
    description:
      "Continuous testing, optimization, and monthly performance reviews.",
  },
] as const;

export default async function ServicesPage() {
  const [services, settings] = await Promise.all([listPublicServices(), getSiteSettings()]);

  return (
    <>
      <PageHero
        title="Our services"
        subtitle="Choose one service or combine them into a monthly plan, built around what your business needs."
        imageUrl="/brand/page-services.jpg"
        imagePosition="50% 12%"
      >
        <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
          <Link href="/contact">Get a free quote</Link>
        </Button>
      </PageHero>

      {/* Alternating Service Rows */}
      <Section variant="white" >
        <div className="space-y-16 lg:space-y-28">
          {services.map((service, index) => {
            const visualOnRight = index % 2 === 1;

            return (
              <div
                key={service.id}
                className="grid grid-cols-1 items-center gap-7 md:grid-cols-2 md:gap-10 lg:gap-16"
              >
                {/* High-contrast rounded visual panel */}
                <div
                  className={cn(
                    visualOnRight ? "md:order-2" : "md:order-1"
                  )}
                >
                  {service.videoUrl ? (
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
                  ) : service.imageUrl ? (
                    <div className="relative aspect-[5/4] w-full overflow-hidden rounded-[20px] bg-ink-900">
                      <CloudinaryImage
                        src={service.imageUrl}
                        alt={service.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 560px"
                        className="object-cover object-[50%_20%]"
                      />
                    </div>
                  ) : (
                    <ServiceVisualMockup slug={service.slug} name={service.name} />
                  )}
                </div>

                {/* Details column */}
                <div
                  className={cn(
                    visualOnRight ? "md:order-1" : "md:order-2"
                  )}
                >
                  <h2 className="text-h2 text-balance text-ink-900">
                    {service.name}
                  </h2>
                  <p className="mt-4 text-body text-ink-700">
                    {service.shortDescription}
                  </p>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {service.includedItems.slice(0, 4).map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-small leading-snug text-ink-700"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    <p className="text-small text-ink-700">
                      <strong className="text-ink-900">Best for:</strong> {service.audience}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-col items-start gap-3 border-t border-ink-200 pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
                    <span className="text-body font-bold text-ink-900">
                      {service.startingPrice ?? "Custom quote"}
                    </span>
                    <Button
                      asChild
                      variant="primary"
                      size="md"
                      className="w-full sm:w-auto"
                    >
                      <Link href={`/services/${service.slug}`}>
                        Learn more
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Decision & Conversion Flow: Comparison Table + 3-Step Strip */}
      <section className="bg-ink-50 py-12 lg:py-16">
        <div className="mx-auto w-full max-w-container space-y-8 px-4 sm:px-6">
          <div className="rounded-card border border-ink-200 bg-white p-5 shadow-soft sm:p-8">
            <h2 className="text-xl font-bold text-ink-900 sm:text-h2">
              Compare Our Services
            </h2>
            <p className="mt-1 text-small text-ink-700">
              Find the right fit for your business goals
            </p>

            {/* Mobile stacked comparison cards */}
            <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:hidden">
              {services.map((service) => (
                <div
                  key={service.id}
                  className="rounded-card border border-ink-200 bg-ink-50/60 p-4"
                >
                  <h3 className="text-small font-bold text-ink-900">
                    {service.name}
                  </h3>
                  <ul className="mt-2.5 space-y-1.5">
                    {COMPARISON_FEATURES.map((feature) => {
                      const included = hasFeature(service.slug, feature);
                      return (
                        <li
                          key={feature}
                          className={cn(
                            "flex items-center gap-2 text-small",
                            included ? "font-medium text-ink-900" : "text-ink-500"
                          )}
                        >
                          {included ? (
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-gold-600"
                              aria-hidden="true"
                            />
                          ) : (
                            <span className="inline-block w-3.5 text-center" aria-hidden="true">
                              —
                            </span>
                          )}
                          <span>{feature}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>

            {/* Desktop comparison table */}
            <div className="mt-6 hidden overflow-x-auto lg:block">
              <Table>
                <TableHeader>
                  <TableRow className="border-b border-ink-200">
                    <TableHead className="font-bold text-ink-900">
                      Service Feature
                    </TableHead>
                    {services.map((service) => (
                      <TableHead
                        key={service.id}
                        className="text-center font-bold text-ink-900"
                      >
                        {service.name}
                      </TableHead>
                    ))}
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {COMPARISON_FEATURES.map((feature) => (
                    <TableRow key={feature}>
                      <TableCell className="font-medium text-ink-700">
                        {feature}
                      </TableCell>
                      {services.map((service) => (
                        <TableCell key={service.id} className="text-center">
                          {hasFeature(service.slug, feature) ? (
                            <Check
                              className="mx-auto h-4 w-4 text-gold-600"
                              aria-label="Included"
                            />
                          ) : (
                            <span className="text-ink-500" aria-label="Not included">
                              —
                            </span>
                          )}
                        </TableCell>
                      ))}
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* 3-Step Monthly Plan Strip */}
          <div className="rounded-card border border-ink-200 bg-white p-5 shadow-soft sm:p-8">
            <h2 className="text-h3 text-ink-900">How a Monthly Plan Works</h2>
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-3">
              {PLAN_STEPS.map((step) => (
                <div key={step.title}>
                  <p className="text-body font-bold text-ink-900">
                    {step.title}
                  </p>
                  <p className="mt-1.5 text-small text-ink-700">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta settings={settings} />
    </>
  );
}
