import { Skeleton } from "@/shared/components/ui/skeleton";

export function SearchResultRowSkeleton({ lines = 2 }: { lines?: number }) {
  return (
    <div
      aria-hidden="true"
      className="flex min-w-0 items-start gap-3 rounded-xl border bg-card p-4"
    >
      <Skeleton className="size-9 shrink-0 rounded-lg" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <Skeleton className="h-6 w-2/5 rounded-sm" />
        {Array.from({ length: lines }, (_, index) => (
          <Skeleton
            key={index}
            className={`h-5 rounded-sm ${index === lines - 1 ? "w-2/3" : "w-full"}`}
          />
        ))}
      </div>
      <Skeleton className="mt-1 size-4 shrink-0 rounded-sm" />
    </div>
  );
}

function ResultGroupSkeleton({ rows }: { rows: number[] }) {
  return (
    <div aria-hidden="true" className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <Skeleton className="size-4 rounded-sm" />
        <Skeleton className="h-5 w-20 rounded-sm" />
      </div>
      <div className="flex flex-col gap-2">
        {rows.map((lines, index) => (
          <SearchResultRowSkeleton key={index} lines={lines} />
        ))}
      </div>
    </div>
  );
}

export function SearchResultsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading search results"
      className="flex flex-col gap-6"
    >
      <span className="sr-only">Loading search results…</span>
      <Skeleton aria-hidden="true" className="h-5 w-24 rounded-sm" />
      <ResultGroupSkeleton rows={[1, 2, 1]} />
    </div>
  );
}

export function SearchTasksGroupSkeleton() {
  return (
    <div
      role="status"
      aria-label="Searching tasks"
      className="flex flex-col gap-3"
    >
      <span className="sr-only">Searching tasks…</span>
      <ResultGroupSkeleton rows={[2, 1]} />
    </div>
  );
}
