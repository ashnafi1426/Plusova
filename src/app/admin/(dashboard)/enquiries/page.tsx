import Link from "next/link";
import { EnquiryStatus } from "@prisma/client";
import { Download } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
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
import { listEnquiries } from "@/server/enquiries";
import { requirePageUser } from "@/lib/auth";

const STATUSES = Object.values(EnquiryStatus);

export default async function AdminEnquiriesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; search?: string; page?: string }>;
}) {
  await requirePageUser();
  const sp = await searchParams;
  const status = STATUSES.find((s) => s === sp.status);
  const search = sp.search?.trim() || undefined;
  const page = Math.max(1, Math.floor(Number(sp.page)) || 1);

  const data = await listEnquiries({ status, search, page, pageSize: 20 });

  const exportParams = new URLSearchParams();
  if (status) exportParams.set("status", status);
  if (search) exportParams.set("search", search);
  const pageHref = (target: number) => {
    const params = new URLSearchParams(exportParams);
    params.set("page", String(target));
    return `/admin/enquiries?${params.toString()}`;
  };
  const exportHref = `/api/admin/enquiries/export${
    exportParams.toString() ? `?${exportParams.toString()}` : ""
  }`;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Enquiries & Leads"
        description={`${data.total} total leads received from the public contact form.`}
      />

      <AdminFilterToolbar
        basePath="/admin/enquiries"
        searchPlaceholder="Search name, phone, email..."
        initialSearch={search}
        filterLabel="Lead Status"
        filterOptions={[
          { label: "All Statuses", value: "" },
          { label: "NEW", value: "NEW" },
          { label: "CONTACTED", value: "CONTACTED" },
          { label: "WON", value: "WON" },
          { label: "LOST", value: "LOST" },
        ]}
        initialFilter={status}
        action={
          <Button asChild variant="primary" size="md" className="h-10 rounded-xl px-4">
            <a href={exportHref} className="inline-flex items-center gap-1.5">
              <Download className="h-4 w-4" aria-hidden="true" />
              Export CSV
            </a>
          </Button>
        }
      />

      <DataTable>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Budget</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.items.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-ink-500">
                  No enquiries found.
                </TableCell>
              </TableRow>
            ) : (
              data.items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell data-label="Name" className="font-semibold">{item.name}</TableCell>
                  <TableCell data-label="Phone">
                    <a href={`tel:${item.phone}`} className="inline-flex min-h-11 items-center underline underline-offset-4 md:min-h-0">
                      {item.phone}
                    </a>
                  </TableCell>
                  <TableCell data-label="Service">{item.service?.name ?? "General"}</TableCell>
                  <TableCell data-label="Budget">{item.budgetRange ?? "—"}</TableCell>
                  <TableCell data-label="Status">
                    <Badge
                      variant={
                        item.status === "WON"
                          ? "success"
                          : item.status === "LOST"
                            ? "danger"
                            : item.status === "CONTACTED"
                              ? "warning"
                              : "gold"
                      }
                    >
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell data-label="Date">{item.createdAt.toISOString().slice(0, 10)}</TableCell>
                  <TableCell data-label="Action" className="text-right">
                    <AdminRowActions
                      editHref={`/admin/enquiries/${item.id}`}
                      editLabel="Manage enquiry"
                      statusActions={[
                        {
                          label: "Mark NEW",
                          endpoint: `/api/admin/enquiries/${item.id}`,
                          payload: { status: "NEW" },
                          active: item.status === "NEW",
                        },
                        {
                          label: "Mark CONTACTED",
                          endpoint: `/api/admin/enquiries/${item.id}`,
                          payload: { status: "CONTACTED" },
                          active: item.status === "CONTACTED",
                        },
                        {
                          label: "Mark WON",
                          endpoint: `/api/admin/enquiries/${item.id}`,
                          payload: { status: "WON" },
                          active: item.status === "WON",
                        },
                        {
                          label: "Mark LOST",
                          endpoint: `/api/admin/enquiries/${item.id}`,
                          payload: { status: "LOST" },
                          active: item.status === "LOST",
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

      {data.totalPages > 1 ? (
        <nav aria-label="Enquiry pages" className="flex items-center justify-between gap-4">
          {data.page > 1 ? (
            <Button asChild variant="secondary" size="md">
              <Link href={pageHref(data.page - 1)}>Previous</Link>
            </Button>
          ) : (
            <span />
          )}
          <span className="text-small text-ink-700">
            Page {data.page} of {data.totalPages}
          </span>
          {data.page < data.totalPages ? (
            <Button asChild variant="secondary" size="md">
              <Link href={pageHref(data.page + 1)}>Next</Link>
            </Button>
          ) : (
            <span />
          )}
        </nav>
      ) : null}
    </div>
  );
}