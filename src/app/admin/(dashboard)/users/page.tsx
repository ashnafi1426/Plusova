import { UserCheck, UserX, Users } from "lucide-react";
import { requirePageUser } from "@/lib/auth";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { StatCard } from "@/components/admin/StatCard";
import { UsersManager } from "@/components/admin/UsersManager";
import { listUsers } from "@/server/users";

export default async function AdminUsersPage() {
  await requirePageUser("OWNER");

  const users = await listUsers();
  const activeCount = users.filter((u) => u.isActive).length;
  const inactiveCount = users.length - activeCount;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="User & Team Access"
        description="Manage Owner and Editor accounts, roles, and active status."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          label="Total Users"
          value={users.length}
          Icon={Users}
          tone="blue"
        />
        <StatCard
          label="Active Accounts"
          value={activeCount}
          Icon={UserCheck}
          tone="emerald"
        />
        <StatCard
          label="Inactive Accounts"
          value={inactiveCount}
          Icon={UserX}
          tone="gold"
        />
      </div>

      <UsersManager users={users} />
    </div>
  );
}
