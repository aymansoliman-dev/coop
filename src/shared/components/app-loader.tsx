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
      <div aria-hidden="true" className="coop-mark-stage size-16">
        <div className="coop-mark-slot coop-slot-purple">
          <div className="coop-mark-piece coop-piece-purple" />
        </div>
        <div className="coop-mark-slot coop-slot-bar">
          <div className="coop-mark-piece coop-piece-bar" />
        </div>
        <div className="coop-mark-slot coop-slot-block">
          <div className="coop-mark-piece coop-piece-block" />
        </div>
      </div>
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
