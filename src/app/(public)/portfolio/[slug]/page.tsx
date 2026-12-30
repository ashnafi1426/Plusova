import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Quote } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CloudinaryImage } from "@/components/ui/cloudinary-image";
import { ResultsBadges } from "@/components/portfolio/ResultsBadges";
import { ShareButtons } from "@/components/portfolio/ShareButtons";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildMetadata, formatIndustry } from "@/lib/seo";
import { getPublicProjectBySlug, listPublicProjects } from "@/server/projects";

export const revalidate = 3600;

export async function generateStaticParams() {
  const projects = await listPublicProjects({ limit: 50 }).catch(() => []);
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getPublicProjectBySlug(slug);
  if (!data) {
    return buildMetadata({
      title: "Case study not found",
      description: "The requested case study could not be found.",
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }

  return buildMetadata({
    title: data.project.title,
    description: data.project.summary.slice(0, 158),
    path: `/portfolio/${data.project.slug}`,
    ogImage: data.project.posterUrl,
  });
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await getPublicProjectBySlug(slug);
  if (!data) {
    notFound();
  }

  const { project, nextProject } = data;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const pageUrl = `${siteUrl}/portfolio/${project.slug}`;
  const primaryServiceSlug = project.services[0]?.service.slug ?? "";

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.summary,
    url: pageUrl,
    image: project.posterUrl,
    creator: {
      "@type": "Organization",
      name: "Plusova Media Solution",
    },
  };

  return (
    <>
      <JsonLd data={creativeWorkSchema} />

      <Section variant="white">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Portfolio", href: "/portfolio" },
            { label: project.title },
          ]}
        />

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="gold">{formatIndustry(project.industry)}</Badge>
          <span className="text-small font-semibold text-ink-700">
            Client: {project.clientName}
          </span>
        </div>

        <h1 className="mt-3 text-h1 text-balance text-ink-900">{project.title}</h1>
        <p className="mt-3 max-w-3xl text-body text-ink-700">{project.summary}</p>

        {/* Video on left, story on right on desktop */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-[360px] overflow-hidden rounded-card border border-ink-200 bg-ink-900 shadow-soft">
              {project.videoUrl ? (
                <video
                  src={project.videoUrl}
                  poster={project.posterUrl}
                  preload="metadata"
                  controls
                  playsInline
                  muted
                  className="h-full w-full object-cover"
                />
              ) : (
                <CloudinaryImage
                  src={project.posterUrl}
                  alt={project.title}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
              )}
            </div>
          </div>

          <div className="space-y-8 lg:col-span-7">
            <div>
              <h2 className="text-h2 text-ink-900">The problem</h2>
              <p className="mt-3 text-body text-ink-700">{project.problem}</p>
            </div>

            <div>
              <h2 className="text-h2 text-ink-900">What we did</h2>
              <p className="mt-3 text-body text-ink-700">{project.solution}</p>
            </div>

            <div>
              <h2 className="mb-4 text-h2 text-ink-900">Results</h2>
              <ResultsBadges results={project.results} />
            </div>

            {project.clientQuote ? (
              <blockquote className="rounded-card border border-ink-200 bg-ink-50 p-6">
                <Quote className="h-6 w-6 text-gold-500" aria-hidden="true" />
                <p className="mt-2 text-h3 font-semibold text-ink-900">
                  &ldquo;{project.clientQuote}&rdquo;
                </p>
                <footer className="mt-2 text-small font-semibold text-ink-700">
                  — {project.clientName}
                </footer>
              </blockquote>
            ) : null}

            {project.services.length > 0 ? (
              <div>
                <h2 className="text-h3 text-ink-900">Services used</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.services.map(({ service }) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      className="inline-flex min-h-[44px] items-center rounded-pill border border-ink-200 bg-white px-4 text-small font-semibold text-ink-900 transition-colors hover:border-gold-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}

            <div className="border-t border-ink-200 pt-6">
              <ShareButtons url={pageUrl} title={project.title} />
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <Link
                  href={
                    primaryServiceSlug
                      ? `/contact?service=${primaryServiceSlug}`
                      : "/contact"
                  }
                >
                  Start a project like this
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Gallery */}
        {project.galleryUrls.length > 0 ? (
          <div className="mt-12 lg:mt-16">
            <h2 className="text-h2 text-ink-900">Campaign visuals</h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {project.galleryUrls.map((url, idx) => (
                <div
                  key={`${url}-${idx}`}
                  className="relative aspect-[4/3] overflow-hidden rounded-card border border-ink-200 bg-ink-50"
                >
                  <CloudinaryImage
                    src={url}
                    alt={`${project.clientName} campaign visual ${idx + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Next project */}
        {nextProject ? (
          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-card border border-ink-200 bg-ink-50 p-5 sm:flex-row sm:items-center sm:p-6 lg:mt-16">
            <div>
              <p className="text-small font-semibold text-ink-700">
                Next project
              </p>
              <p className="mt-1 text-h3 text-ink-900">{nextProject.title}</p>
            </div>
            <Button asChild variant="dark" size="md" className="w-full sm:w-auto">
              <Link href={`/portfolio/${nextProject.slug}`}>
                View case study
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>
        ) : null}
      </Section>
    </>
  );
}
