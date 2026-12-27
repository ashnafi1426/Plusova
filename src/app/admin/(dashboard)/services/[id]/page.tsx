import Link from "next/link";
import { notFound } from "next/navigation";
import { ServiceForm } from "@/components/admin/ServiceForm";
import { getAdminService } from "@/server/services";
import { requirePageUser } from "@/lib/auth";
import type { FaqItem } from "@/types";

export default async function AdminEditServicePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requirePageUser();
  const { id } = await params;
  const service = await getAdminService(id);
  if (!service) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">Edit Service</h1>
        <Link
          href="/admin/services"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to services
        </Link>
      </div>
      <ServiceForm
        initial={{
          ...service,
          faq: Array.isArray(service.faq) ? (service.faq as unknown as FaqItem[]) : [],
        }}
      />
    </div>
  );
}