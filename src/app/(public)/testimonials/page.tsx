import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCta } from "@/components/home/FinalCta";
import { ProofStrip } from "@/components/home/ProofStrip";
import { TestimonialsGrid } from "@/components/testimonials/TestimonialsGrid";
import { buildMetadata } from "@/lib/seo";
import { DEFAULT_PROOF_STATS, getSiteSettings } from "@/lib/site";
import { listPublicTestimonials } from "@/server/testimonials";
import type { ProofStat } from "@/types";

export const revalidate = 3600;

export const metadata: Metadata = buildMetadata({
  title: "Client Stories",
  description:
    "Real feedback from Ethiopian brands and business owners who grow on TikTok and Instagram with Key Digital Marketing.",
  path: "/testimonials",
});

export default async function TestimonialsPage() {
  const [testimonials, settings] = await Promise.all([
    listPublicTestimonials(),
    getSiteSettings(),
  ]);

  const proofStats = Array.isArray(settings.proofStats)
    ? (settings.proofStats as unknown as ProofStat[])
    : DEFAULT_PROOF_STATS;

  return (
    <>
      <PageHero
        title="Client stories"
        subtitle="What business owners say about working with us."
        imageUrl="/brand/page-testimonials.jpg"
        imagePosition="50% 18%"
      />

      {testimonials.length > 0 ? (
        <TestimonialsGrid testimonials={testimonials} />
      ) : (
        <section className="py-16 text-center">
          <p className="text-body text-ink-700">Client testimonials coming soon.</p>
        </section>
      )}

      <ProofStrip stats={proofStats} variant="muted" />
      <FinalCta settings={settings} title="Ready to be our next success story?" />
    </>
  );
}
