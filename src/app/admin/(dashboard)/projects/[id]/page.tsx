import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectForm } from "@/components/admin/ProjectForm";
import { getAdminProject } from "@/server/projects";
import { listAdminServices } from "@/server/services";
import { requirePageUser } from "@/lib/auth";

export default async function AdminEditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requirePageUser();
  const { id } = await params;
  const [project, services] = await Promise.all([
    getAdminProject(id),
    listAdminServices(),
  ]);

  if (!project) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">Edit Project</h1>
        <Link
          href="/admin/projects"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to projects
        </Link>
      </div>
      <ProjectForm
        initial={{
          id: project.id,
          title: project.title,
          clientName: project.clientName,
          industry: project.industry,
          summary: project.summary,
          problem: project.problem,
          solution: project.solution,
          videoUrl: project.videoUrl,
          videoPublicId: project.videoPublicId,
          posterUrl: project.posterUrl,
          clientQuote: project.clientQuote,
          clientPermission: project.clientPermission,
          isPublished: project.isPublished,
          isFeatured: project.isFeatured,
          sortOrder: project.sortOrder,
          results: project.results.map((r) => ({ label: r.label, value: r.value })),
          serviceIds: project.services.map((s) => s.serviceId),
        }}
        services={services.map((s) => ({ id: s.id, name: s.name }))}
      />
    </div>
  );
}