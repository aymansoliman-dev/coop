import { cn } from "@/shared/lib/utils";

const MARK_PATH = "M100 0H300V200H100V300H0V100H100Z";

export function AppLoader({ className }: { className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "flex h-dvh w-full items-center justify-center bg-background",
        className,
      )}
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 300 300"
        className="coop-loader-mark size-24"
      >
        <defs>
          <clipPath id="coop-loader-shape">
            <path d={MARK_PATH} />
          </clipPath>
          <linearGradient
            id="coop-loader-sheen"
            x1="0"
            y1="0"
            x2="0"
            y2="40"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" className="coop-loader-sheen-stop" />
            <stop offset="1" className="coop-loader-fill-stop" />
          </linearGradient>
        </defs>
        <g clipPath="url(#coop-loader-shape)">
          <rect width="300" height="300" className="coop-loader-track" />
          <g className="coop-loader-level">
            <rect
              x="0"
              y="0"
              width="300"
              height="40"
              fill="url(#coop-loader-sheen)"
            />
            <rect
              x="0"
              y="38"
              width="300"
              height="262"
              className="coop-loader-fill"
            />
          </g>
        </g>
      </svg>
      <span className="sr-only">Loading</span>
    </div>
  );
}
