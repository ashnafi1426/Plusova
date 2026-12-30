import type { ReactNode } from "react";
import { requirePageUser } from "@/lib/auth";
import { AdminSidebar } from "@/components/admin/AdminSidebar";
import { AdminTopbar } from "@/components/admin/AdminTopbar";

export default async function AdminDashboardLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const user = await requirePageUser();

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] lg:flex-row">
      <AdminSidebar role={user.role} userName={user.name} />
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminTopbar
          userName={user.name}
          userEmail={user.email}
          role={user.role}
        />
        <main id="main" className="min-w-0 flex-1 p-4 sm:p-6">
          {children}
        </main>
        <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-ink-200/70 bg-white px-4 py-3 text-xs text-ink-500 sm:px-6">
          <p>© {new Date().getFullYear()} Plusova Media Solution • All rights reserved</p>
          <p className="inline-flex items-center gap-2 font-medium text-ink-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
            System Online
          </p>
        </footer>
      </div>
    </div>
  );
}
