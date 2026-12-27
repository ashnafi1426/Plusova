import { Skeleton } from "@/components/ui/skeleton";

export default function PublicLoading() {
  return (
    <div aria-busy="true" aria-label="Loading page">
      <div className="bg-[#0E0E0E] py-12 lg:py-16">
        <div className="mx-auto w-full max-w-container space-y-4 px-4 sm:px-6">
          <Skeleton className="h-4 w-28 bg-white/10" />
          <Skeleton className="h-10 w-72 max-w-full bg-white/15" />
          <Skeleton className="h-5 w-96 max-w-full bg-white/10" />
        </div>
      </div>

      <div className="mx-auto w-full max-w-container space-y-6 px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-64 w-full rounded-card" />
          <Skeleton className="h-64 w-full rounded-card" />
          <Skeleton className="hidden h-64 w-full rounded-card lg:block" />
        </div>
      </div>
    </div>
  );
}
