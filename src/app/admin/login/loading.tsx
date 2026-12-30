import { Skeleton } from "@/components/ui/skeleton";

export default function AdminLoginLoading() {
  return (
    <main
      aria-busy="true"
      aria-label="Loading admin sign in"
      className="flex min-h-screen items-center justify-center bg-ink-50 px-4 py-12"
    >
      <div className="w-full max-w-md rounded-2xl border border-ink-200/70 bg-white p-6 shadow-xs space-y-5">
        <div className="flex flex-col items-center space-y-3">
          <Skeleton className="h-11 w-40" />
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-4 w-64" />
        </div>
        <div className="space-y-4">
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-pill" />
        </div>
      </div>
    </main>
  );
}
