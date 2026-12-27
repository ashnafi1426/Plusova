import Link from "next/link";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { listAdminServices } from "@/server/services";
import { requirePageUser } from "@/lib/auth";

export default async function AdminNewProjectPage() {
  await requirePageUser();
  const services = await listAdminServices();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">New Project</h1>
        <Link
          href="/admin/projects"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to projects
        </Link>
      </div>
      <ProjectForm services={services.map((s) => ({ id: s.id, name: s.name }))} />
    </div>
  );
}