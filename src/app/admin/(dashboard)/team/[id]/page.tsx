import Link from "next/link";
import { notFound } from "next/navigation";
import { TeamForm } from "@/components/admin/TeamForm";
import { getAdminTeamMember } from "@/server/team";
import { requirePageUser } from "@/lib/auth";

export default async function AdminEditTeamMemberPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requirePageUser();
  const { id } = await params;
  const member = await getAdminTeamMember(id);
  if (!member) notFound();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h1 className="text-h2 text-ink-900">Edit Team Member</h1>
        <Link
          href="/admin/team"
          className="inline-flex min-h-[44px] shrink-0 items-center text-small font-semibold text-ink-700 underline underline-offset-4"
        >
          Back to team
        </Link>
      </div>
      <TeamForm initial={member} />
    </div>
  );
}