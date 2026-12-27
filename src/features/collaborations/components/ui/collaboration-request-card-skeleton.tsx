import Masonry from "react-masonry-css";
import { Skeleton } from "@/shared/components/ui/skeleton";

const BREAKPOINTS = { default: 4, 1280: 3, 1024: 2, 640: 1 };

export function CollaborationRequestCardSkeleton({
  lines = 2,
}: {
  lines?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="collaboration-request-card overflow-hidden rounded-xl border"
    >
      <div className="flex items-center border-b">
        <div className="flex w-full items-center gap-2 p-2 text-sm">
          <Skeleton className="size-8 shrink-0 rounded-lg" />
          <Skeleton className="h-5 w-28 rounded-sm" />
          <Skeleton className="ml-auto size-8 shrink-0 rounded-full" />
        </div>
      </div>
      <div className="bg-card text-card-foreground">
        <div className="flex items-center gap-3 p-4 pb-0">
          <Skeleton className="size-8 shrink-0" />
          <Skeleton className="h-7 w-40" />
        </div>
        <div className="mt-2 flex flex-col gap-1 px-4 py-1">
          <Skeleton className="h-5 w-full rounded-sm" />
          {lines > 1 && <Skeleton className="h-5 w-4/5 rounded-sm" />}
        </div>
        <div className="p-2">
          <Skeleton className="ml-auto size-6 rounded-md" />
        </div>
      </div>
    </div>
  );
}

export function CollaborationRequestMasonrySkeleton({
  count = 7,
  className,
  label = "Loading collaboration requests",
}: {
  count?: number;
  className?: string;
  label?: string;
}) {
  return (
    <div role="status" aria-label={label} className="contents">
      <span className="sr-only">{label}…</span>
      <Masonry
        breakpointCols={BREAKPOINTS}
        className={className ?? "flex w-auto gap-2"}
        columnClassName="flex flex-col gap-2"
      >
        {Array.from({ length: count }, (_, index) => (
          <CollaborationRequestCardSkeleton
            key={index}
            lines={index % 3 === 1 ? 1 : 2}
          />
        ))}
      </Masonry>
    </div>
  );
}
