import { cn } from "cn";
import { Skeleton } from "@/shared/components/ui/skeleton";
import { TasksTableSkeleton } from "@/features/tasks/components/tasks-table-skeleton";

export default function ProjectOverviewSkeleton({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-label="Loading project"
      className={cn(className, "flex h-full flex-col")}
    >
      <span className="sr-only">Loading project…</span>

      <div
        aria-hidden="true"
        className="relative z-20 flex items-center gap-4 px-4 pt-6 pb-5 sm:px-5 md:px-6 lg:px-8"
      >
        <div className="w-24 aspect-square">
          <Skeleton className="size-full rounded-lg" />
        </div>
        <div className="flex flex-col gap-4">
          <Skeleton
            className="rounded-lg"
            style={{
              height: "calc(min(9vmin, 2.5rem) * 1.5)",
              width: "min(45vmin, 18rem)",
            }}
          />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Skeleton className="size-8 rounded-md" />
          <div className="flex items-center gap-4">
            <Skeleton className="size-8 rounded-md" />
            <Skeleton className="size-8 rounded-md" />
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="min-h-0 flex-1">
        <TasksTableSkeleton />
      </div>
    </div>
  );
}
