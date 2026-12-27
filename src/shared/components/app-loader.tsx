import { cn } from "@/shared/lib/utils";

export function AppLoader({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex h-dvh w-full flex-col items-center justify-center gap-6 bg-background",
        className,
      )}
    >
      <svg
        viewBox="0 0 300 300"
        aria-hidden="true"
        className="size-14 overflow-visible"
      >
        <g className="coop-loader-purple">
          <rect x="100" y="0" width="200" height="200" fill="#6842ee" />
        </g>
        <g className="coop-loader-lavender">
          <path d="M0 100h200v200H100V200H0V100Z" fill="#b2a1ff" />
          <rect x="100" y="100" width="100" height="100" fill="#b2a1ff" />
        </g>
      </svg>
      <div
        aria-hidden="true"
        className="h-0.5 w-24 overflow-hidden rounded-full bg-border"
      >
        <div className="coop-loader-bar h-full w-2/5 rounded-full bg-foreground/45" />
      </div>
      <span className="sr-only">Loading</span>
    </div>
  );
}
