import { CheckCircle2, EyeOff, UserCheck } from "lucide-react";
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
import { listAdminTeamMembers } from "@/server/team";
import { requirePageUser } from "@/lib/auth";

export default async function AdminTeamPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string; status?: string; sort?: string }>;
}) {
  await requirePageUser();
  const [members, sp] = await Promise.all([listAdminTeamMembers(), searchParams]);

  const search = sp.search?.trim().toLowerCase() ?? "";
  const statusFilter = sp.status ?? "";
  const sort = sp.sort ?? "";

  const publishedCount = members.filter((m) => m.isPublished).length;
  const hiddenCount = members.length - publishedCount;

  const filtered = members
    .filter((m) => {
      const matchesStatus =
        !statusFilter ||
        (statusFilter === "published" && m.isPublished) ||
        (statusFilter === "hidden" && !m.isPublished);
      const matchesSearch =
        !search ||
        m.name.toLowerCase().includes(search) ||
        m.role.toLowerCase().includes(search);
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
        title="Team Profiles"
        description="Manage creative directors, videographers, and strategists shown on the About page."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Members"
          value={members.length}
          Icon={UserCheck}
          tone="blue"
        />
        <StatCard
          label="Published"
          value={publishedCount}
          Icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="Hidden"
          value={hiddenCount}
          Icon={EyeOff}
          tone="gold"
        />
      </div>

      <AdminFilterToolbar
        basePath="/admin/team"
        searchPlaceholder="Search team by name or role..."
        initialSearch={sp.search}
        filterLabel="Profile Visibility"
        filterOptions={[
          { label: "All Members", value: "" },
          { label: "Published", value: "published" },
          { label: "Hidden", value: "hidden" },
        ]}
        initialFilter={statusFilter}
        initialSort={sort}
        action={
          <AdminCreateModal
            kind="team"
            buttonLabel="Add member"
            title="Add Team Member"
            description="Add a team member profile with contact details, TikTok, portfolio/website, and social links."
          />
        }
      />

      <DataTable>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-ink-500">
                  No team members match your filter.
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((m) => (
                <TableRow key={m.id}>
                  <TableCell data-label="Name" className="font-semibold text-ink-900">
                    {m.name}
                  </TableCell>
                  <TableCell data-label="Role">{m.role}</TableCell>
                  <TableCell data-label="Phone">{m.phone ?? "—"}</TableCell>
                  <TableCell data-label="Email">{m.email ?? "—"}</TableCell>
                  <TableCell data-label="Status">
                    <Badge variant={m.isPublished ? "success" : "outline"}>
                      {m.isPublished ? "• Published" : "• Hidden"}
                    </Badge>
                  </TableCell>
                  <TableCell data-label="Action" className="text-right">
                    <AdminRowActions
                      editHref={`/admin/team/${m.id}`}
                      editLabel="Edit member"
                      itemName={m.name}
                      deleteEndpoint={`/api/admin/team/${m.id}`}
                      statusActions={[
                        {
                          label: "Publish",
                          endpoint: `/api/admin/team/${m.id}`,
                          payload: { isPublished: true },
                          active: m.isPublished,
                        },
                        {
                          label: "Hide",
                          endpoint: `/api/admin/team/${m.id}`,
                          payload: { isPublished: false },
                          active: !m.isPublished,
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
