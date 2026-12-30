"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Check,
  ExternalLink,
  Filter,
  MoreVertical,
  Pencil,
  RefreshCw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";

interface DataTableProps {
  children: ReactNode;
}

export function DataTable({ children }: DataTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-ink-200/70 bg-white shadow-xs">
      <div className="flex items-center justify-between gap-2 border-b border-ink-100 bg-ink-50/70 px-4 py-2.5 text-xs font-medium text-ink-600 md:hidden">
        <span>👉 Swipe table horizontally to see all columns</span>
      </div>
      {children}
      <div className="flex items-center justify-between border-t border-ink-100 bg-ink-50/40 px-4 py-2.5 text-xs text-ink-500">
        <span>Plusova Media Solution</span>
        <span>Admin Records</span>
      </div>
    </div>
  );
}

export interface FilterOption {
  label: string;
  value: string;
}

interface AdminFilterToolbarProps {
  basePath: string;
  searchPlaceholder: string;
  initialSearch?: string;
  filterLabel?: string;
  filterOptions: FilterOption[];
  initialFilter?: string;
  initialSort?: string;
  action?: ReactNode;
}

export function AdminFilterToolbar({
  basePath,
  searchPlaceholder,
  initialSearch = "",
  filterLabel = "Status",
  filterOptions,
  initialFilter = "",
  initialSort = "",
  action,
}: AdminFilterToolbarProps) {
  const router = useRouter();
  const [search, setSearch] = useState(initialSearch);
  const [status, setStatus] = useState(initialFilter);
  const [sort, setSort] = useState(initialSort);
  const [showFilters, setShowFilters] = useState(
    Boolean(initialFilter || initialSort)
  );

  const navigate = (nextSearch: string, nextStatus: string, nextSort: string) => {
    const qs = new URLSearchParams();
    if (nextSearch.trim()) qs.set("search", nextSearch.trim());
    if (nextStatus) qs.set("status", nextStatus);
    if (nextSort) qs.set("sort", nextSort);
    const query = qs.toString();
    router.push(query ? `${basePath}?${query}` : basePath);
  };

  const handleReset = () => {
    setSearch("");
    setStatus("");
    setSort("");
    router.push(basePath);
  };

  return (
    <div className="space-y-3">
      {/* Main Toolbar Card */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          navigate(search, status, sort);
        }}
        className="flex flex-wrap items-center gap-2.5 rounded-2xl border border-ink-200/70 bg-white p-3.5 shadow-xs"
      >
        <div className="relative w-full basis-full sm:w-auto sm:min-w-[200px] sm:flex-1 sm:basis-auto">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label={searchPlaceholder}
            placeholder={searchPlaceholder}
            className="h-10 w-full rounded-xl border border-ink-200 bg-ink-50/50 pl-9 pr-4 text-small text-ink-900 placeholder:text-ink-500 focus:border-gold-500 focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="button"
          onClick={() => setShowFilters((prev) => !prev)}
          aria-expanded={showFilters}
          className={cn(
            "inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 text-small font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500",
            showFilters
              ? "border-gold-300 bg-gold-50 text-gold-800"
              : "border-ink-200 bg-white text-ink-800 hover:bg-ink-50"
          )}
        >
          {showFilters ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              Hide Filters
            </>
          ) : (
            <>
              <Filter className="h-4 w-4" aria-hidden="true" />
              Filter
            </>
          )}
        </button>

        <Link
          href={basePath}
          onClick={(e) => {
            e.preventDefault();
            handleReset();
            router.refresh();
          }}
          aria-label="Refresh list"
          title="Refresh list"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 bg-white text-ink-700 transition-colors hover:bg-ink-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
        </Link>

        {action}
      </form>

      {/* Expandable 3-Column Filter Drawer */}
      {showFilters ? (
        <div className="grid grid-cols-1 items-end gap-4 rounded-2xl border border-ink-200/70 bg-white p-4 shadow-xs sm:grid-cols-3">
          <div>
            <label
              htmlFor="admin-filter-status"
              className="mb-1.5 block text-xs font-semibold text-ink-700"
            >
              {filterLabel}
            </label>
            <select
              id="admin-filter-status"
              value={status}
              onChange={(e) => {
                const next = e.target.value;
                setStatus(next);
                navigate(search, next, sort);
              }}
              className="h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-small font-medium text-ink-900 focus:border-gold-500 focus:outline-none"
            >
              {filterOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="admin-filter-sort"
              className="mb-1.5 block text-xs font-semibold text-ink-700"
            >
              Sort Order
            </label>
            <select
              id="admin-filter-sort"
              value={sort}
              onChange={(e) => {
                const next = e.target.value;
                setSort(next);
                navigate(search, status, next);
              }}
              className="h-10 w-full rounded-xl border border-ink-200 bg-white px-3 text-small font-medium text-ink-900 focus:border-gold-500 focus:outline-none"
            >
              <option value="">Default Order</option>
              <option value="az">Alphabetical (A–Z)</option>
              <option value="za">Alphabetical (Z–A)</option>
            </select>
          </div>

          <Button
            type="button"
            variant="secondary"
            size="md"
            onClick={handleReset}
            className="h-10 w-full rounded-xl border-ink-200 bg-white text-ink-800 hover:bg-ink-50"
          >
            <RefreshCw className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </Button>
        </div>
      ) : null}
    </div>
  );
}

export interface RowStatusAction {
  label: string;
  endpoint: string;
  payload: Record<string, unknown>;
  active?: boolean;
}

interface AdminRowActionsProps {
  editHref: string;
  editLabel?: string;
  viewHref?: string;
  statusActions?: RowStatusAction[];
  deleteEndpoint?: string;
  itemName?: string;
}

export function AdminRowActions({
  editHref,
  editLabel = "Edit",
  viewHref,
  statusActions = [],
  deleteEndpoint,
  itemName = "this item",
}: AdminRowActionsProps) {
  const router = useRouter();
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);

  const handleStatusChange = async (action: RowStatusAction) => {
    if (busy) return;
    setBusy(true);
    try {
      const res = await fetch(action.endpoint, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action.payload),
      });
      if (!res.ok) {
        const json = (await res.json().catch(() => ({}))) as {
          error?: { message?: string };
        };
        toast({
          title: json.error?.message ?? "Failed to update status",
          variant: "danger",
        });
        return;
      }
      toast({ title: `Updated: ${action.label}`, variant: "success" });
      router.refresh();
    } catch {
      toast({ title: "Network error while updating status", variant: "danger" });
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteEndpoint || busy) return;
    if (!window.confirm(`Delete ${itemName}? This cannot be undone.`)) return;
    setBusy(true);
    try {
      const res = await fetch(deleteEndpoint, { method: "DELETE" });
      if (!res.ok) {
        toast({ title: "Failed to delete item", variant: "danger" });
        return;
      }
      toast({ title: "Deleted successfully", variant: "success" });
      router.refresh();
    } catch {
      toast({ title: "Network error while deleting", variant: "danger" });
    } finally {
      setBusy(false);
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          disabled={busy}
          aria-label="Open row actions"
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 disabled:opacity-50"
        >
          <MoreVertical className="h-4 w-4" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48 rounded-2xl p-1.5">
        <DropdownMenuItem asChild>
          <Link href={editHref} className="flex items-center gap-2 font-semibold">
            <Pencil className="h-3.5 w-3.5 text-blue-600" aria-hidden="true" />
            {editLabel}
          </Link>
        </DropdownMenuItem>

        {viewHref ? (
          <DropdownMenuItem asChild>
            <Link
              href={viewHref}
              target="_blank"
              className="flex items-center gap-2 font-medium"
            >
              <ExternalLink className="h-3.5 w-3.5 text-ink-500" aria-hidden="true" />
              View on site
            </Link>
          </DropdownMenuItem>
        ) : null}

        {statusActions.length > 0 ? (
          <div className="my-1 border-t border-ink-100 pt-1">
            {statusActions.map((act) => (
              <DropdownMenuItem
                key={act.label}
                onSelect={() => void handleStatusChange(act)}
                className="flex items-center justify-between gap-2 text-xs font-semibold"
              >
                <span>{act.label}</span>
                {act.active ? (
                  <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                ) : null}
              </DropdownMenuItem>
            ))}
          </div>
        ) : null}

        {deleteEndpoint ? (
          <div className="my-1 border-t border-ink-100 pt-1">
            <DropdownMenuItem
              onSelect={() => void handleDelete()}
              className="flex items-center gap-2 font-semibold text-danger focus:bg-danger/10 focus:text-danger"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Delete
            </DropdownMenuItem>
          </div>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
