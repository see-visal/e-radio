import { cn } from "@/lib/utils";

const BAR_TIMING = [
  { duration: 620, delay: 0 },
  { duration: 840, delay: 120 },
  { duration: 520, delay: 240 },
  { duration: 760, delay: 90 },
  { duration: 680, delay: 300 },
];

/**
 * Small bouncing bars used on cards and in the mini player to signal "this is
 * the station currently on air". Freezes flat when `active` is false.
 */
export function Equalizer({
  active = true,
  bars = 4,
  className,
}: {
  active?: boolean;
  bars?: number;
  className?: string;
}) {
  return (
    // Height comes from `className` — a base height here would win over it.
    <span className={cn("flex items-end gap-[3px]", className)} aria-hidden>
      {Array.from({ length: bars }).map((_, index) => {
        const timing = BAR_TIMING[index % BAR_TIMING.length];
        return (
          <span
            key={index}
            className={cn(
              "w-[3px] origin-bottom rounded-full bg-current transition-[height,opacity,transform] duration-300 ease-out-expo",
              active ? "animate-eq" : "h-1 opacity-50",
            )}
            style={
              active
                ? {
                    height: "100%",
                    animationDuration: `${timing.duration}ms`,
                    animationDelay: `${timing.delay}ms`,
                  }
                : undefined
            }
          />
        );
      })}
    </span>
  );
}

/** Tall stereo-style waveform for the full player screen. */
export function Waveform({
  active = true,
  className,
}: {
  active?: boolean;
  className?: string;
}) {
  // Deterministic, whole-number heights: the browser rewrites fractional
  // percentages when it parses the style attribute, which would otherwise read
  // as a hydration mismatch.
  const heights = Array.from({ length: 44 }, (_, i) => {
    const wave = Math.sin(i * 0.55) * 0.5 + Math.sin(i * 1.7) * 0.28;
    return Math.round(26 + Math.abs(wave) * 62);
  });

  return (
    <div
      className={cn("flex items-center justify-between gap-[3px]", className)}
      aria-hidden
    >
      {heights.map((height, index) => (
        <span
          key={index}
          className={cn(
            "flex-1 origin-center rounded-full bg-current transition-[height,opacity,transform] duration-500 ease-out-expo",
            active ? "animate-eq" : "opacity-40",
          )}
          style={{
            height: `${active ? height : Math.round(height * 0.35)}%`,
            animationDuration: `${700 + (index % 7) * 110}ms`,
            animationDelay: `${(index % 11) * 70}ms`,
          }}
        />
      ))}
    </div>
  );
}
