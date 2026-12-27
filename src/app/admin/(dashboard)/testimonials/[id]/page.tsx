import Link from "next/link";
import { notFound } from "next/navigation";
import { TestimonialForm } from "@/components/admin/TestimonialForm";
import { getAdminTestimonial } from "@/server/testimonials";
import { requirePageUser } from "@/lib/auth";

export default async function AdminEditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requirePageUser();
  const { id } = await params;
  const testimonial = await getAdminTestimonial(id);
  if (!testimonial) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">Edit Testimonial</h1>
        <Link
          href="/admin/testimonials"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to testimonials
        </Link>
      </div>
      <TestimonialForm initial={testimonial} />
    </div>
  );
}