import { cn } from "@/lib/utils";

interface LogoMarkProps {
  className?: string;
  /** Animates the waveform bars beside the "E". */
  animated?: boolean;
}

/**
 * The E-Radio glyph: a rounded "E" trailed by four waveform bars.
 * Drawn with strokes so it stays crisp at every size and inherits `color`.
 */
export function LogoMark({ className, animated = false }: LogoMarkProps) {
  const bars = [
    { x: 84, height: 26 },
    { x: 96, height: 44 },
    { x: 108, height: 62 },
    { x: 120, height: 34 },
  ];

  return (
    <svg
      viewBox="0 0 132 96"
      fill="none"
      role="img"
      aria-label="E-Radio"
      className={cn("h-auto w-full", className)}
    >
      <g
        stroke="currentColor"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* The "E" — stem plus three arms, all with round terminals. */}
        <path d="M22 17.5 H58" />
        <path d="M22 48 H52" />
        <path d="M22 78.5 H58" />
        <path d="M22 17.5 V78.5" />
      </g>

      <g fill="currentColor">
        {bars.map((bar, index) => (
          <rect
            key={bar.x}
            x={bar.x - 4}
            y={48 - bar.height / 2}
            width="8"
            height={bar.height}
            rx="4"
            className={cn(
              "logo-wave-bar",
              animated && "logo-wave-bar--active",
            )}
            style={
              animated
                ? {
                    animationDelay: `${index * 120}ms`,
                    animationDuration: `${620 + index * 130}ms`,
                  }
                : undefined
            }
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * App-icon treatment: the glyph inside a brand-gradient squircle.
 * Used on the onboarding slides and anywhere the product needs a "logo tile".
 */
export function AppIcon({
  className,
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative grid place-items-center rounded-[28%] bg-brand-gradient shadow-float",
        className,
      )}
    >
      <LogoMark animated={animated} className="w-[58%] text-white" />
    </div>
  );
}
