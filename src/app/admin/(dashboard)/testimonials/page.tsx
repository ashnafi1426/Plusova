import { CheckCircle2, FileEdit, MessageSquareQuote } from "lucide-react";
import { AdminCreateModal } from "@/components/admin/AdminCreateModal";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { AdminFilterToolbar, AdminRowActions, DataTable } from "@/components/admin/DataTable";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { listAdminTestimonials } from "@/server/testimonials";
import { requirePageUser } from "@/lib/auth";

export default async function AdminTestimonialsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string; sort?: string }>;
}) {
  await requirePageUser();
  const [testimonials, sp] = await Promise.all([listAdminTestimonials(), searchParams]);

  const search = sp.search?.trim().toLowerCase() ?? "";
  const statusFilter = sp.status ?? "";
  const sort = sp.sort ?? "";

  const publishedCount = testimonials.filter((t) => t.isPublished).length;
  const draftCount = testimonials.length - publishedCount;

  const filtered = testimonials
    .filter((t) => {
      const matchesStatus =
        !statusFilter ||
        (statusFilter === "published" && t.isPublished) ||
        (statusFilter === "draft" && !t.isPublished);
      const matchesSearch =
        !search ||
        t.personName.toLowerCase().includes(search) ||
        t.businessName.toLowerCase().includes(search) ||
        t.quote.toLowerCase().includes(search);
      return matchesStatus && matchesSearch;
    })
    .sort((a, b) => {
      if (sort === "az") return a.personName.localeCompare(b.personName);
      if (sort === "za") return b.personName.localeCompare(a.personName);
      return 0;
    });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Client Testimonials"
        description="Manage client quotes, business reviews, and video testimonials."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Testimonials"
          value={testimonials.length}
          Icon={MessageSquareQuote}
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
        basePath="/admin/testimonials"
        searchPlaceholder="Search by person, business, or quote..."
        initialSearch={sp.search}
        filterLabel="Testimonial Status"
        filterOptions={[
          { label: "All Testimonials", value: "" },
          { label: "Published", value: "published" },
          { label: "Drafts", value: "draft" },
        ]}
        initialFilter={statusFilter}
        initialSort={sort}
        action={
          <AdminCreateModal
            kind="testimonial"
            buttonLabel="Add testimonial"
            title="Add Testimonial"
            description="Add a client quote, business name, and optional photo or video testimonial."
          />
        }
      />

      <DataTable>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Person</TableHead>
              <TableHead>Business</TableHead>
              <TableHead>Quote</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-ink-500">
                  No testimonials match your filter.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((t) => (
                <TableRow key={t.id}>
                  <TableCell data-label="Person" className="font-semibold text-ink-900">
                    {t.personName}
                  </TableCell>
                  <TableCell data-label="Business">{t.businessName}</TableCell>
                  <TableCell data-label="Quote" className="md:max-w-sm md:truncate">
                    {t.quote}
                  </TableCell>
                  <TableCell data-label="Status">
                    <Badge variant={t.isPublished ? "success" : "outline"}>
                      {t.isPublished ? "• Published" : "• Draft"}
                    </Badge>
                  </TableCell>
                  <TableCell data-label="Action" className="text-right">
                    <AdminRowActions
                      editHref={`/admin/testimonials/${t.id}`}
                      editLabel="Edit testimonial"
                      itemName={t.personName}
                      deleteEndpoint={`/api/admin/testimonials/${t.id}`}
                      statusActions={[
                        {
                          label: "Publish",
                          endpoint: `/api/admin/testimonials/${t.id}`,
                          payload: { isPublished: true },
                          active: t.isPublished,
                        },
                        {
                          label: "Set Draft",
                          endpoint: `/api/admin/testimonials/${t.id}`,
                          payload: { isPublished: false },
                          active: !t.isPublished,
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
