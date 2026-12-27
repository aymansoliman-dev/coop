import Masonry from "react-masonry-css";
import { Skeleton } from "@/shared/components/ui/skeleton";

const BREAKPOINTS = { default: 4, 1280: 3, 1024: 2, 640: 1 };

const STATEMENT_WIDTHS = ["w-full", "w-11/12", "w-2/3"];

export function ProjectCardSkeleton({ lines = 3 }: { lines?: number }) {
  return (
    <div
      aria-hidden="true"
      className="flex min-h-16 w-full flex-col justify-center gap-2 overflow-hidden rounded-xl border bg-card p-5 text-card-foreground"
    >
      <div className="flex w-full items-center justify-start gap-2.5">
        <Skeleton className="size-6 shrink-0" />
        <Skeleton className="h-7 w-32" />
        <Skeleton className="mr-1 ml-auto size-5 shrink-0" />
      </div>
      <div className="flex flex-col gap-1">
        {STATEMENT_WIDTHS.slice(0, lines).map((width) => (
          <Skeleton key={width} className={`h-4 rounded-sm ${width}`} />
        ))}
      </div>
    </div>
  );
}

export function ProjectMasonrySkeleton({
  count = 7,
  className,
  label = "Loading projects",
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
          <ProjectCardSkeleton key={index} lines={index % 3 === 1 ? 2 : 3} />
        ))}
      </Masonry>
    </div>
  );
}
