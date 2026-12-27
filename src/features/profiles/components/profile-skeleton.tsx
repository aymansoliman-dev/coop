import { Skeleton } from "@/shared/components/ui/skeleton";
import { ProjectMasonrySkeleton } from "@/features/projects/components/ui/project-card-skeleton";

const STAT_EDGES = [
  "border-b sm:border-r xl:border-b-0",
  "border-b lg:border-r xl:border-b-0",
  "border-b sm:border-r sm:border-b-0 lg:border-r-0 lg:border-b xl:border-r xl:border-b-0",
  "lg:col-span-3 xl:col-span-1",
];

export function ProfileSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading profile"
      className="flex h-full min-h-0 flex-col gap-6 px-4 pt-6 pb-4 sm:px-5 md:px-6 md:pt-8 lg:px-8"
    >
      <span className="sr-only">Loading profile…</span>

      {/* Basic info */}
      <div
        aria-hidden="true"
        className="flex shrink-0 flex-col items-start gap-2 sm:flex-row sm:items-end"
      >
        <div className="z-20 flex w-full overflow-hidden bg-background md:w-auto">
          <Skeleton className="h-28 w-28 shrink-0 rounded-2xl md:h-32 md:w-32" />
          <div className="flex w-full items-center px-6">
            <div className="flex flex-col gap-1">
              <div className="flex flex-col-reverse gap-1">
                <Skeleton className="h-7 w-40 rounded-md md:h-8" />
                <Skeleton className="h-5 w-24 rounded-sm" />
              </div>
              <div className="flex items-center gap-2">
                <Skeleton className="size-5 rounded-sm" />
                <Skeleton className="h-5 w-28 rounded-sm" />
              </div>
            </div>
          </div>
        </div>
        <div className="ml-auto flex w-full items-center gap-2 *:basis-1/2 sm:w-auto">
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="size-8 rounded-lg" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="flex min-h-0 flex-1 flex-col gap-6 overflow-hidden *:shrink-0"
      >
        {/* About */}
        <div className="flex flex-col gap-1">
          <Skeleton className="h-5 w-3/4 rounded-sm" />
          <Skeleton className="h-5 w-1/2 rounded-sm" />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 rounded-2xl border sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {STAT_EDGES.map((edges, index) => (
            <div
              key={index}
              className={`flex items-baseline gap-1 p-4 ${edges}`}
            >
              <Skeleton className="h-8 w-12 rounded-md" />
              <Skeleton className="h-5 w-20 rounded-sm" />
            </div>
          ))}
        </div>

        {/* Projects */}
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Skeleton className="size-4 rounded-sm" />
            <Skeleton className="h-6 w-24 rounded-md" />
          </div>
          <ProjectMasonrySkeleton
            count={3}
            className="flex w-auto gap-2"
            label="Loading projects"
          />
        </div>
      </div>
    </div>
  );
}
