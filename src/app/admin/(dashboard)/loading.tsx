import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="mx-auto w-full max-w-container px-4 py-16 sm:px-6 lg:py-24">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="mt-4 h-12 w-3/4 max-w-xl" />
      <Skeleton className="mt-3 h-6 w-2/3 max-w-lg" />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    </div>
  );
}
