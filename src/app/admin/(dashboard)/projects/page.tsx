import Link from "next/link";
import { CheckCircle2, FileEdit, FolderKanban, Plus } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { AdminFilterToolbar, AdminRowActions, DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { formatIndustry } from "@/lib/seo";
import { listAdminProjects } from "@/server/projects";
import { requirePageUser } from "@/lib/auth";

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string; sort?: string }>;
}) {
  await requirePageUser();
  const [projects, sp] = await Promise.all([listAdminProjects(), searchParams]);

  const search = sp.search?.trim().toLowerCase() ?? "";
  const statusFilter = sp.status ?? "";
  const sort = sp.sort ?? "";

  const liveCount = projects.filter((p) => p.isPublished && p.clientPermission).length;
  const draftCount = projects.length - liveCount;

  const filtered = projects
    .filter((p) => {
      const isLive = p.isPublished && p.clientPermission;
      const matchesStatus =
        !statusFilter ||
        (statusFilter === "live" && isLive) ||
        (statusFilter === "draft" && !isLive);
      const matchesSearch =
        !search ||
        p.title.toLowerCase().includes(search) ||
        p.clientName.toLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sort === "az") return a.title.localeCompare(b.title);
      if (sort === "za") return b.title.localeCompare(a.title);
      return 0;
    });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Projects & Portfolio"
        description="Manage 9:16 video case studies. Both Published and Client Permission must be enabled for a project to appear publicly."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Projects"
          value={projects.length}
          Icon={FolderKanban}
          tone="blue"
        />
        <StatCard
          label="Live on Site"
          value={liveCount}
          Icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Drafts"
          value={draftCount}
          Icon={FileEdit}
          tone="gold"
        />
      </div>

      <AdminFilterToolbar
        basePath="/admin/projects"
        searchPlaceholder="Search projects by title or client..."
        initialSearch={sp.search}
        filterLabel="Project Status"
        filterOptions={[
          { label: "All Projects", value: "" },
          { label: "Live on Site", value: "live" },
          { label: "Drafts", value: "draft" },
        ]}
        initialFilter={statusFilter}
        initialSort={sort}
        action={
          <Button asChild variant="primary" size="md" className="h-10 rounded-xl px-4">
            <Link href="/admin/projects/new" className="inline-flex items-center gap-1.5">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add project
            </Link>
          </Button>
        }
      />

      <DataTable>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Title</TableHead>
              <TableHead>Client</TableHead>
              <TableHead>Industry</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-ink-500">
                  No projects match your filter.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((p) => {
                const isLive = p.isPublished && p.clientPermission;
                return (
                  <TableRow key={p.id}>
                    <TableCell data-label="Title" className="font-semibold text-ink-900">
                      {p.title}
                    </TableCell>
                    <TableCell data-label="Client">{p.clientName}</TableCell>
                    <TableCell data-label="Industry">{formatIndustry(p.industry)}</TableCell>
                    <TableCell data-label="Status">
                      <Badge variant={isLive ? "success" : "outline"}>
                        {isLive ? "• Live" : "• Draft"}
                      </Badge>
                    </TableCell>
                    <TableCell data-label="Action" className="text-right">
                      <AdminRowActions
                        editHref={`/admin/projects/${p.id}`}
                        editLabel="Edit project"
                        viewHref={isLive ? `/portfolio/${p.slug}` : undefined}
                        itemName={p.title}
                        deleteEndpoint={`/api/admin/projects/${p.id}`}
                        statusActions={[
                          {
                            label: "Set Live",
                            endpoint: `/api/admin/projects/${p.id}`,
                            payload: { isPublished: true, clientPermission: true },
                            active: isLive,
                          },
                          {
                            label: "Set Draft",
                            endpoint: `/api/admin/projects/${p.id}`,
                            payload: { isPublished: false },
                            active: !isLive,
                          },
                        ]}
                      />
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </DataTable>
    </div>
  );
}
