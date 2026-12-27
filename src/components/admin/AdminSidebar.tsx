"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import {
  Briefcase,
  ChevronRight,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquareQuote,
  PanelLeft,
  Search,
  Settings,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import type { UserRole } from "@/types";
import { cn } from "@/lib/utils";

interface AdminSidebarProps {
  role: UserRole;
  userName?: string;
}

const NAV_ITEMS = [
  { label: "Dashboard", href: "/admin", Icon: LayoutDashboard, ownerOnly: false },
  { label: "Projects", href: "/admin/projects", Icon: FolderKanban, ownerOnly: false },
  { label: "Services", href: "/admin/services", Icon: Briefcase, ownerOnly: false },
  {
    label: "Testimonials",
    href: "/admin/testimonials",
    Icon: MessageSquareQuote,
    ownerOnly: false,
  },
  { label: "Team", href: "/admin/team", Icon: UserCheck, ownerOnly: false },
  { label: "Enquiries", href: "/admin/enquiries", Icon: Mail, ownerOnly: false },
  { label: "Settings", href: "/admin/settings", Icon: Settings, ownerOnly: true },
  { label: "Users", href: "/admin/users", Icon: Users, ownerOnly: true },
] as const;

function showActive(el: HTMLAnchorElement | null) {
  const nav = el?.parentElement;
  if (el && nav) nav.scrollLeft = el.offsetLeft - (nav.clientWidth - el.offsetWidth) / 2;
}

export function AdminSidebar({ role, userName = "Key Digital" }: AdminSidebarProps) {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const items = NAV_ITEMS.filter((item) => !item.ownerOnly || role === "OWNER").filter(
    (item) => item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  const initial = userName.trim().charAt(0).toUpperCase() || "K";

  return (
    <>
      {/* Mobile Top Bar with Hamburger Menu */}
      <div className="sticky top-0 z-40 flex h-16 items-center justify-between border-b border-ink-200/80 bg-white px-4 lg:hidden">
        <Link
          href="/admin"
          className="inline-flex min-h-[44px] items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <BrandLogo variant="dark" className="scale-90 origin-left" />
        </Link>
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open admin menu"
          aria-expanded={mobileOpen}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-900 transition-colors hover:bg-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <Menu className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Mobile Slide-In Drawer */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Admin navigation">
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
          />
          <aside className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col bg-white text-ink-900 shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-ink-200/60 px-4">
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="inline-flex min-h-[44px] items-center"
              >
                <BrandLogo variant="dark" className="scale-90 origin-left" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close admin menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 text-ink-700 hover:bg-ink-50"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="px-4 pt-4">
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-ink-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search menu..."
                  aria-label="Search admin menu"
                  className="h-9 w-full rounded-xl border border-ink-200 bg-ink-50/70 pl-9 pr-4 text-xs text-ink-900 placeholder:text-ink-500 focus:border-gold-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 pt-5">
              <p className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-ink-500">
                Menu
              </p>
              <nav aria-label="Mobile admin navigation" className="flex flex-col gap-1">
                {items.map((item) => {
                  const Icon = item.Icon;
                  const isActive =
                    item.href === "/admin"
                      ? pathname === "/admin"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);

                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-[44px] items-center justify-between rounded-xl px-3 text-small font-semibold transition-colors",
                        isActive
                          ? "border border-gold-200/80 bg-gold-50 text-ink-900"
                          : "text-ink-700 hover:bg-ink-50 hover:text-ink-900"
                      )}
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon
                          className={cn(
                            "h-4 w-4 shrink-0",
                            isActive ? "text-gold-600" : "text-ink-500"
                          )}
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight
                        className={cn(
                          "h-3.5 w-3.5",
                          isActive ? "text-gold-600" : "text-ink-300"
                        )}
                        aria-hidden="true"
                      />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="border-t border-ink-200/70 p-3">
              <div className="flex items-center justify-between rounded-xl bg-ink-50/70 px-3 py-2.5">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-500/20 text-xs font-extrabold text-gold-800">
                    {initial}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-ink-900">{userName}</p>
                    <p className="text-[11px] font-semibold text-gold-700">{role}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => signOut({ callbackUrl: "/admin/login" })}
                  aria-label="Sign out"
                  title="Sign out"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-500 hover:bg-white hover:text-ink-900"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </aside>
        </div>
      ) : null}

      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden w-full shrink-0 flex-col border-r border-ink-200/80 bg-white text-ink-900 transition-all duration-200 lg:flex lg:min-h-screen",
          collapsed ? "lg:w-20" : "lg:w-68"
        )}
      >
      {/* Brand header */}
      <div
        className={cn(
          "flex h-16 items-center border-b border-ink-200/60 px-4",
          collapsed ? "justify-between lg:justify-center lg:px-2" : "justify-between lg:px-5"
        )}
      >
        <Link
          href="/admin"
          className={cn(
            "inline-flex min-h-[44px] items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
            collapsed && "lg:hidden"
          )}
        >
          <BrandLogo variant="dark" className="scale-90 origin-left" />
        </Link>
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          aria-expanded={!collapsed}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          className="hidden h-9 w-9 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-600 transition-colors hover:bg-ink-50 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 lg:inline-flex"
        >
          <PanelLeft className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Menu search (desktop) */}
      {!collapsed ? (
        <div className="hidden px-4 pt-4 lg:block">
          <div className="relative flex items-center">
            <Search
              className="pointer-events-none absolute left-3 h-4 w-4 text-ink-500"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search menu..."
              aria-label="Search admin menu"
              className="h-9 w-full rounded-xl border border-ink-200 bg-ink-50/70 pl-9 pr-10 text-xs text-ink-900 placeholder:text-ink-500 focus:border-gold-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-gold-500/20"
            />
            <span className="pointer-events-none absolute right-2.5 rounded border border-ink-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-ink-500">
              ⌘K
            </span>
          </div>
        </div>
      ) : null}

      {/* Navigation */}
      <div className={cn("px-3 pt-3 lg:flex-1 lg:pt-5", collapsed ? "lg:px-2.5" : "lg:px-4")}>
        {!collapsed ? (
          <p className="mb-2 hidden px-2 text-[11px] font-bold uppercase tracking-wider text-ink-500 lg:block">
            Menu
          </p>
        ) : null}
        <nav
          aria-label="Admin navigation"
          className="flex gap-1.5 overflow-x-auto pb-3 [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible lg:pb-0"
        >
          {items.map((item) => {
            const Icon = item.Icon;
            const isActive =
              item.href === "/admin"
                ? pathname === "/admin"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                ref={isActive ? showActive : undefined}
                className={cn(
                  "flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl px-3 text-small font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
                  collapsed ? "justify-between lg:justify-center lg:px-0" : "justify-between",
                  isActive
                    ? "border border-gold-200/80 bg-gold-50 text-ink-900"
                    : "text-ink-700 hover:bg-ink-50 hover:text-ink-900"
                )}
              >
                <span className="flex items-center gap-2.5">
                  <Icon
                    className={cn(
                      "h-4 w-4 shrink-0",
                      isActive ? "text-gold-600" : "text-ink-500"
                    )}
                    aria-hidden="true"
                  />
                  <span className={cn(collapsed && "lg:hidden")}>{item.label}</span>
                </span>
                {!collapsed ? (
                  <ChevronRight
                    className={cn(
                      "hidden h-3.5 w-3.5 lg:block",
                      isActive ? "text-gold-600" : "text-ink-300"
                    )}
                    aria-hidden="true"
                  />
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Bottom user footer (desktop) */}
      <div className="hidden border-t border-ink-200/70 p-3 lg:block">
        <div
          className={cn(
            "flex items-center rounded-xl bg-ink-50/70 py-2.5",
            collapsed ? "justify-center px-2" : "justify-between px-3"
          )}
        >
          {!collapsed ? (
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gold-500/20 text-xs font-extrabold text-gold-800">
                {initial}
              </span>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-ink-900">{userName}</p>
                <p className="text-[11px] font-semibold text-gold-700">{role}</p>
              </div>
            </div>
          ) : null}
          <button
            type="button"
            onClick={() => signOut({ callbackUrl: "/admin/login" })}
            aria-label="Sign out"
            title="Sign out"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-500 transition-colors hover:bg-white hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
    </>
  );
}
