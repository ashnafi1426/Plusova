import Link from "next/link";
import { Briefcase, CheckCircle2, FileEdit, Plus } from "lucide-react";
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
import { listAdminServices } from "@/server/services";
import { requirePageUser } from "@/lib/auth";

export default async function AdminServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string; sort?: string }>;
}) {
  await requirePageUser();
  const [services, sp] = await Promise.all([listAdminServices(), searchParams]);

  const search = sp.search?.trim().toLowerCase() ?? "";
  const statusFilter = sp.status ?? "";
  const sort = sp.sort ?? "";

  const publishedCount = services.filter((s) => s.isPublished).length;
  const draftCount = services.length - publishedCount;

  const filtered = services
    .filter((s) => {
      const matchesStatus =
        !statusFilter ||
        (statusFilter === "published" && s.isPublished) ||
        (statusFilter === "draft" && !s.isPublished);
      const matchesSearch = !search || s.name.toLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sort === "az") return a.name.localeCompare(b.name);
      if (sort === "za") return b.name.localeCompare(a.name);
      return 0;
    });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Services Management"
        description="Manage agency service offerings, deliverables, media, and starting ETB prices."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Services"
          value={services.length}
          Icon={Briefcase}
          tone="blue"
        />
        <StatCard
          label="Published"
          value={publishedCount}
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
        basePath="/admin/services"
        searchPlaceholder="Search services by name..."
        initialSearch={sp.search}
        filterLabel="Service Status"
        filterOptions={[
          { label: "All Services", value: "" },
          { label: "Published", value: "published" },
          { label: "Drafts", value: "draft" },
        ]}
        initialFilter={statusFilter}
        initialSort={sort}
        action={
          <Button asChild variant="primary" size="md" className="h-10 rounded-xl px-4">
            <Link href="/admin/services/new" className="inline-flex items-center gap-1.5">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add service
            </Link>
          </Button>
        }
      />

      <DataTable>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Starting price</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center text-ink-500">
                  No services match your filter.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((s) => (
                <TableRow key={s.id}>
                  <TableCell data-label="Name" className="font-semibold text-ink-900">
                    {s.name}
                  </TableCell>
                  <TableCell data-label="Starting price">{s.startingPrice ?? "Custom"}</TableCell>
                  <TableCell data-label="Status">
                    <Badge variant={s.isPublished ? "success" : "outline"}>
                      {s.isPublished ? "• Published" : "• Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell data-label="Action" className="text-right">
                    <AdminRowActions
                      editHref={`/admin/services/${s.id}`}
                      editLabel="Edit service"
                      viewHref={s.isPublished ? `/services/${s.slug}` : undefined}
                      itemName={s.name}
                      deleteEndpoint={`/api/admin/services/${s.id}`}
                      statusActions={[
                        {
                          label: "Publish",
                          endpoint: `/api/admin/services/${s.id}`,
                          payload: { isPublished: true },
                          active: s.isPublished,
                        },
                        {
                          label: "Set Draft",
                          endpoint: `/api/admin/services/${s.id}`,
                          payload: { isPublished: false },
                          active: !s.isPublished,
                        },
                      ]}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </DataTable>
    </div>
  );
}
