type AppLoaderProps = {
  /** Logo width and height in px */
  size?: number;
  /** Seconds for one lap */
  duration?: number;
  /** Fill the viewport (app boot) or just the parent */
  fullScreen?: boolean;
  label?: string;
};

// The logo's lines on a 100-unit grid: right 2, down 2, left 1, up 3,
// right 2, down 2, left 3, up 1. Starts mid-edge so the ends meet cleanly.
const TRACE = "M0 150 v-50 h200 v200 h-100 v-300 h200 v200 h-300 v-50 Z";

// % of the lap
const FADE = 14; // faded part at the end of the tail
const LAYERS = 12; // steps in that fade
const SHORT = 60; // ray length at its shortest
const LONG = 106; // just past one lap, so the head meets the tail

// CSS keyframes for each layer. One cycle is two laps: the ray grows, then shrinks.
// t runs from 0 to 2 in laps; extra stops mark where a layer reaches a full lap.
const KEYFRAMES = Array.from({ length: LAYERS }, (_, i) => {
  const trim = (FADE * i) / LAYERS;
  const full = (100 + trim - SHORT) / (LONG - SHORT);
  const times = full < 1 ? [0, full, 1, 2 - full, 2] : [0, 1, 2];

  const stops = times.map((t) => {
    const grow = 1 - Math.abs(t - 1);
    const length = Math.min(100, SHORT + (LONG - SHORT) * grow - trim);
    return `${t * 50}% { stroke-dasharray: ${length} ${100 - length}; stroke-dashoffset: ${length - t * 100}; }`;
  });

  return `@keyframes app-loader-${i} { ${stops.join(" ")} }`;
}).join("\n");

export default function AppLoader({
  size = 96,
  duration = 2.2,
  fullScreen = true,
  label = "Loading",
}: AppLoaderProps) {
  return (
    <div
      className="text-ring"
      role="status"
      aria-label={label}
      style={{
        display: "grid",
        placeItems: "center",
        width: "100%",
        minHeight: fullScreen ? "100dvh" : "100%",
      }}
    >
      <style>{`
        ${KEYFRAMES}
        @media (prefers-reduced-motion: reduce) {
          .app-loader-ray { animation: none !important; }
        }
      `}</style>

      {/* viewBox is padded so the stroke isn't clipped at the edges */}
      <svg
        width={size}
        height={size}
        viewBox="-12 -12 324 324"
        fill="none"
        stroke="currentColor"
        strokeWidth={11}
        aria-hidden="true"
      >
        {/* Stacked copies share one front end, so their overlap fades toward the tail */}
        {Array.from({ length: LAYERS }, (_, i) => (
          <path
            key={i}
            d={TRACE}
            pathLength={100}
            strokeOpacity={1 / (LAYERS - i)}
            className="app-loader-ray"
            style={{
              animation: `app-loader-${i} ${duration * 2}s linear infinite`,
            }}
          />
        ))}
      </svg>
    </div>
  );
}
