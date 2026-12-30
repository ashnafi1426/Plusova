import Link from "next/link";
import {
  Briefcase,
  Building2,
  Calendar,
  FolderKanban,
  Mail,
  TrendingUp,
} from "lucide-react";
import { AdminCreateModal } from "@/components/admin/AdminCreateModal";
import { StatCard } from "@/components/admin/StatCard";
import { AdminRowActions, DataTable } from "@/components/admin/DataTable";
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
import { getDashboardStats } from "@/server/stats";
import { listEnquiries } from "@/server/enquiries";
import { listAdminServices } from "@/server/services";
import { requirePageUser } from "@/lib/auth";

export default async function AdminDashboardPage() {
  const user = await requirePageUser();
  const [stats, recent, services] = await Promise.all([
    getDashboardStats(),
    listEnquiries({ page: 1, pageSize: 5 }),
    listAdminServices(),
  ]);

  const conversionPct = `${(stats.conversionRate * 100).toFixed(1)}%`;
  const totalEnquiries =
    stats.enquiriesByStatus.NEW +
    stats.enquiriesByStatus.CONTACTED +
    stats.enquiriesByStatus.WON +
    stats.enquiriesByStatus.LOST;

  const statusRows = [
    { label: "New leads", count: stats.enquiriesByStatus.NEW, barColor: "bg-gold-500" },
    { label: "Contacted", count: stats.enquiriesByStatus.CONTACTED, barColor: "bg-blue-500" },
    { label: "Won", count: stats.enquiriesByStatus.WON, barColor: "bg-emerald-500" },
    { label: "Lost", count: stats.enquiriesByStatus.LOST, barColor: "bg-ink-300" },
  ] as const;

  return (
    <div className="space-y-6">
      {/* Administrator Welcome Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-ink-200/70 bg-white p-5 shadow-xs sm:p-6">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-extrabold tracking-tight text-ink-900 sm:text-2xl">
              Administrator Dashboard
            </h1>
            <span className="inline-flex items-center gap-1 rounded-full bg-gold-50 px-2.5 py-0.5 text-xs font-semibold text-gold-700">
              <Building2 className="h-3 w-3" aria-hidden="true" />
              Plusova Media Solution
            </span>
            <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
              {user.role}
            </span>
          </div>
          <p className="text-small text-ink-500">
            Real-time overview of client enquiries, 9:16 portfolio reels, services, and
            conversion performance.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Button
            asChild
            variant="secondary"
            size="md"
            className="rounded-xl border-ink-200 bg-white text-ink-700 hover:bg-ink-50"
          >
            <Link href="/admin/enquiries">View Enquiries</Link>
          </Button>
          <AdminCreateModal
            kind="project"
            buttonLabel="Add project"
            title="Add Portfolio Project"
            description="Create a new 9:16 video case study. Enable both Client Permission and Published to make it live."
            services={services.map((s) => ({ id: s.id, name: s.name }))}
          />
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Enquiries (7 days)"
          value={stats.enquiriesThisWeek}
          hint="Incoming leads this week"
          Icon={Mail}
          tone="blue"
        />
        <StatCard
          label="Enquiries (This month)"
          value={stats.enquiriesThisMonth}
          hint="Monthly lead volume"
          Icon={Calendar}
          tone="violet"
        />
        <StatCard
          label="Conversion rate"
          value={conversionPct}
          hint={`${stats.enquiriesByStatus.WON} won leads`}
          Icon={TrendingUp}
          tone="emerald"
        />
        <StatCard
          label="Published projects"
          value={stats.publishedProjectCount}
          hint="Live on portfolio"
          Icon={FolderKanban}
          tone="gold"
        />
      </div>

      {/* Bottom 2-column Analytics & Table */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Recent Enquiries */}
        <div className="space-y-4 rounded-2xl border border-ink-200/70 bg-white p-5 shadow-xs sm:p-6 lg:col-span-7">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="text-body font-extrabold text-ink-900 sm:text-lg">
                Recent Enquiries
              </h2>
              <p className="text-xs text-ink-500">
                Latest inbound project inquiries from the website
              </p>
            </div>
            <Button
              asChild
              variant="secondary"
              size="md"
              className="rounded-xl border-ink-200 text-xs"
            >
              <Link href="/admin/enquiries">View all</Link>
            </Button>
          </div>

          <DataTable>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Phone</TableHead>
                  <TableHead>Service</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recent.items.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={5} className="text-center text-ink-500">
                      No enquiries yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  recent.items.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell data-label="Name" className="font-semibold">
                        {item.name}
                      </TableCell>
                      <TableCell data-label="Phone">{item.phone}</TableCell>
                      <TableCell data-label="Service">
                        {item.service?.name ?? "General"}
                      </TableCell>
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
        </div>

        {/* Lead Pipeline & Quick Shortcuts */}
        <div className="space-y-5 rounded-2xl border border-ink-200/70 bg-white p-5 shadow-xs sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-body font-extrabold text-ink-900 sm:text-lg">
                Lead Pipeline
              </h2>
              <p className="text-xs text-ink-500">
                Breakdown across {totalEnquiries} total enquiries
              </p>
            </div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gold-50 text-gold-600">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>

          <div className="space-y-3.5">
            {statusRows.map((row) => {
              const pct =
                totalEnquiries > 0 ? Math.round((row.count / totalEnquiries) * 100) : 0;
              return (
                <div key={row.label} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-ink-700">{row.label}</span>
                    <span className="text-ink-900">
                      {row.count} ({pct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-ink-100">
                    <div
                      className={`h-full rounded-full ${row.barColor}`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2.5 border-t border-ink-100 pt-4">
            <Link
              href="/admin/projects"
              className="rounded-xl border border-ink-200 bg-ink-50/50 px-3 py-2.5 text-center text-xs font-semibold text-ink-900 transition-colors hover:border-gold-400 hover:bg-gold-50"
            >
              Manage Projects
            </Link>
            <Link
              href="/admin/services"
              className="rounded-xl border border-ink-200 bg-ink-50/50 px-3 py-2.5 text-center text-xs font-semibold text-ink-900 transition-colors hover:border-gold-400 hover:bg-gold-50"
            >
              Manage Services
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
