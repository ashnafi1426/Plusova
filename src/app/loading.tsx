import { Skeleton } from "@/components/ui/skeleton";

export default function RootLoading() {
  return (
    <div aria-busy="true" aria-label="Loading page" className="min-h-screen bg-white">
      <div className="h-20 border-b border-ink-200/80 bg-white px-4 sm:px-6">
        <div className="mx-auto flex h-full max-w-container items-center justify-between">
          <Skeleton className="h-10 w-36" />
          <Skeleton className="h-10 w-28 rounded-pill" />
        </div>
      </div>
      <div className="mx-auto max-w-container space-y-6 px-4 py-12 sm:px-6">
        <Skeleton className="h-10 w-64 max-w-full" />
        <Skeleton className="h-5 w-96 max-w-full" />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-60 w-full rounded-card" />
          <Skeleton className="h-60 w-full rounded-card" />
          <Skeleton className="hidden h-60 w-full rounded-card lg:block" />
        </div>
      </div>
    </div>
  );
}
