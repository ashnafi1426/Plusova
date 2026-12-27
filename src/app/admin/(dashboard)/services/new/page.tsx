import Link from "next/link";
import { ServiceForm } from "@/components/admin/ServiceForm";
import { requirePageUser } from "@/lib/auth";

export default async function AdminNewServicePage() {
  await requirePageUser();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">New Service</h1>
        <Link
          href="/admin/services"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to services
        </Link>
      </div>
      <ServiceForm />
    </div>
  );
}