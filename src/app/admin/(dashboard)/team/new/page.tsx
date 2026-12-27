import Link from "next/link";
import { TeamForm } from "@/components/admin/TeamForm";
import { requirePageUser } from "@/lib/auth";

export default async function AdminNewTeamMemberPage() {
  await requirePageUser();
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">Add Team Member</h1>
        <Link
          href="/admin/team"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to team
        </Link>
      </div>
      <TeamForm />
    </div>
  );
}