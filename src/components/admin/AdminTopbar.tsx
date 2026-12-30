"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Building2,
  ChevronDown,
  LogOut,
  Maximize,
  Search,
  Settings,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { UserRole } from "@/types";

interface AdminTopbarProps {
  userName: string;
  userEmail: string;
  role: UserRole;
}

function getPageTitle(pathname: string): string {
  if (pathname === "/admin") return "Dashboard";
  if (pathname.startsWith("/admin/projects")) return "Projects";
  if (pathname.startsWith("/admin/services")) return "Services";
  if (pathname.startsWith("/admin/testimonials")) return "Testimonials";
  if (pathname.startsWith("/admin/team")) return "Team";
  if (pathname.startsWith("/admin/enquiries")) return "Enquiries";
  if (pathname.startsWith("/admin/settings")) return "Settings";
  if (pathname.startsWith("/admin/users")) return "Users";
  return "Dashboard";
}

export function AdminTopbar({ userName, userEmail, role }: AdminTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [quickSearch, setQuickSearch] = useState("");

  const pageTitle = getPageTitle(pathname);
  const initial = userName.trim().charAt(0).toUpperCase() || "K";

  const toggleFullscreen = () => {
    if (typeof document === "undefined") return;
    if (!document.fullscreenElement) {
      void document.documentElement.requestFullscreen().catch(() => undefined);
    } else {
      void document.exitFullscreen().catch(() => undefined);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickSearch.trim();
    if (!q) return;
    const target =
      pathname.startsWith("/admin/projects") ||
      pathname.startsWith("/admin/services") ||
      pathname.startsWith("/admin/testimonials") ||
      pathname.startsWith("/admin/team")
        ? pathname
        : "/admin/enquiries";
    router.push(`${target}?search=${encodeURIComponent(q)}`);
  };

  return (
    <header className="sticky top-16 z-30 flex h-16 items-center justify-between gap-3 border-b border-ink-200/80 bg-white px-4 lg:top-0 lg:px-6">
      {/* Left: Page title + Workspace pill */}
      <div className="flex items-center gap-3">
        <h2 className="text-body font-extrabold text-ink-900 sm:text-lg">
          {pageTitle}
        </h2>
        <span className="hidden items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 sm:inline-flex">
          <Building2 className="h-3.5 w-3.5" aria-hidden="true" />
          Plusova Media Solution
        </span>
      </div>

      {/* Right: Search pill, Language/Site badge, Fullscreen, Refresh, Profile Dropdown */}
      <div className="flex items-center gap-2">
        <form onSubmit={handleSearch} className="relative hidden md:block">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={quickSearch}
            onChange={(e) => setQuickSearch(e.target.value)}
            aria-label="Quick search"
            placeholder="Search..."
            className="h-9 w-48 rounded-full border border-ink-200 bg-ink-50/50 pl-9 pr-4 text-xs text-ink-900 placeholder:text-ink-500 focus:w-56 focus:border-gold-500 focus:bg-white focus:outline-none transition-all"
          />
        </form>

        <Button
          type="button"
          variant="ghost"
          size="md"
          onClick={toggleFullscreen}
          aria-label="Toggle fullscreen"
          title="Toggle fullscreen"
          className="hidden h-9 w-9 rounded-xl border border-ink-200 p-0 text-ink-700 hover:bg-ink-50 sm:inline-flex"
        >
          <Maximize className="h-4 w-4" aria-hidden="true" />
        </Button>

        {/* Profile dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="flex h-10 items-center gap-2.5 rounded-full border border-ink-200 bg-white pl-1.5 pr-3 transition-colors hover:bg-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold-500/20 text-xs font-extrabold text-gold-800">
              {initial}
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-xs font-bold leading-tight text-ink-900">
                {userName}
              </span>
              <span className="block text-[10px] font-medium leading-tight text-ink-500">
                {role}
              </span>
            </span>
            <ChevronDown className="h-3.5 w-3.5 text-ink-500" aria-hidden="true" />
          </button>

          {menuOpen ? (
            <>
              <div
                aria-hidden="true"
                onClick={() => setMenuOpen(false)}
                className="fixed inset-0 z-40"
              />
              <div
                role="menu"
                className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-2xl border border-ink-200 bg-white p-1.5 shadow-soft"
              >
                <div className="flex items-center gap-3 border-b border-ink-100 px-3 py-2.5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink-100 text-xs font-bold text-ink-700">
                    {initial}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink-900">{userName}</p>
                    <p className="truncate text-[11px] text-ink-500">{userEmail}</p>
                  </div>
                </div>

                {role === "OWNER" ? (
                  <Link
                    href="/admin/settings"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="mt-1 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-ink-700 hover:bg-ink-50 hover:text-ink-900"
                  >
                    <Settings className="h-3.5 w-3.5" aria-hidden="true" />
                    Settings
                  </Link>
                ) : null}

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => signOut({ callbackUrl: "/admin/login" })}
                  className="mt-0.5 flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold text-danger hover:bg-danger/10"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sign out
                </button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </header>
  );
}
