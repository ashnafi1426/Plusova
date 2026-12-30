import type { Metadata } from "next";
import { TestimonialsHero } from "@/components/testimonials/TestimonialsHero";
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
    "Real feedback from Ethiopian brands and business owners who grow with Plusova Media Solution.",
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
      <TestimonialsHero imageUrl="/uploads/projects/yt-0-vwsvUpjbA.jpg" />

      <div id="testimonials-grid" className="scroll-mt-20">
        {testimonials.length > 0 ? (
          <TestimonialsGrid testimonials={testimonials} />
        ) : (
          <section className="py-16 text-center">
            <p className="text-body text-ink-700">Client testimonials coming soon.</p>
          </section>
        )}
      </div>

      <ProofStrip stats={proofStats} variant="muted" />
      <FinalCta settings={settings} title="Ready to be our next success story?" />
    </>
  );
}
