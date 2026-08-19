import Image from "next/image";

import { artworkForSeed } from "@/lib/artwork";
import { cn, hashOf } from "@/lib/utils";
import type { ArtPattern, Gradient } from "@/types";

/**
 * Shared cover art renderer. Local public assets are preferred; the gradient
 * gradient plus one of five decorative patterns — enough variety that a
 * screen full of them does not read as a wall of identical rectangles.
 */
export function Artwork({
  gradient,
  pattern = "waves",
  seed = "",
  imageSrc,
  className,
  rounded = "rounded-2xl",
  position = "relative",
  label,
  children,
}: {
  gradient: Gradient;
  pattern?: ArtPattern;
  /** Shifts the pattern so two items sharing a gradient still differ. */
  seed?: string;
  /** Optional explicit public asset for content that owns its own artwork. */
  imageSrc?: string;
  className?: string;
  rounded?: string;
  /**
   * The pattern and vignette layers need a positioned ancestor, so the root
   * owns its `position`. Pass `"absolute"` (plus `inset-0` in `className`) to
   * stretch it behind a card — a bare `absolute` in `className` would lose to
   * the base `relative`, since stylesheet order decides, not attribute order.
   */
  position?: "relative" | "absolute";
  /** Initials rendered in the middle, used for artist avatars. */
  label?: string;
  children?: React.ReactNode;
}) {
  const [from, to] = gradient;
  const offset = hashOf(seed || from) % 40;
  const resolvedImage = imageSrc ?? (seed ? artworkForSeed(seed) : undefined);

  return (
    <div
      className={cn(position, "overflow-hidden", rounded, className)}
      style={{ backgroundImage: `linear-gradient(145deg, ${from}, ${to})` }}
    >
      {resolvedImage && (
        <Image
          src={resolvedImage}
          alt=""
          fill
          sizes="(max-width: 1024px) 50vw, 320px"
          className="object-cover"
          aria-hidden
        />
      )}

      {!resolvedImage && <PatternLayer pattern={pattern} offset={offset} />}

      {/* Grounding vignette so white text always sits on something darker */}
      <span
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(8,10,24,0.5),transparent_60%)]"
        aria-hidden
      />

      {label && (
        <span className="absolute inset-0 grid place-items-center text-white/90">
          <span className="text-[0.9em] font-bold tracking-wide">{label}</span>
        </span>
      )}

      {children}
    </div>
  );
}

function PatternLayer({
  pattern,
  offset,
}: {
  pattern: ArtPattern;
  offset: number;
}) {
  const common = "pointer-events-none absolute inset-0 h-full w-full";

  if (pattern === "rings") {
    return (
      <svg className={common} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {[16, 28, 40, 52].map((r, i) => (
          <circle
            key={r}
            cx={70 - offset / 4}
            cy={30 + offset / 5}
            r={r}
            fill="none"
            stroke="white"
            strokeOpacity={0.16 - i * 0.03}
            strokeWidth="1.4"
          />
        ))}
      </svg>
    );
  }

  if (pattern === "grid") {
    return (
      <svg className={common} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`v${i}`}
            x1={i * 16 + (offset % 8)}
            y1="0"
            x2={i * 16 + (offset % 8)}
            y2="100"
            stroke="white"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
        ))}
        {Array.from({ length: 7 }).map((_, i) => (
          <line
            key={`h${i}`}
            x1="0"
            y1={i * 16 + (offset % 8)}
            x2="100"
            y2={i * 16 + (offset % 8)}
            stroke="white"
            strokeOpacity="0.1"
            strokeWidth="0.8"
          />
        ))}
      </svg>
    );
  }

  if (pattern === "beam") {
    return (
      <svg className={common} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {[0, 1, 2, 3].map((i) => (
          <polygon
            key={i}
            points={`${-20 + i * 34 + offset / 3},0 ${4 + i * 34 + offset / 3},0 ${-30 + i * 34 + offset / 3},100 ${-54 + i * 34 + offset / 3},100`}
            fill="white"
            fillOpacity={0.09 - i * 0.015}
          />
        ))}
      </svg>
    );
  }

  if (pattern === "dots") {
    return (
      <svg className={common} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 8 }).map((__, col) => (
            <circle
              key={`${row}-${col}`}
              cx={col * 13 + 6 + (row % 2 ? 6 : 0)}
              cy={row * 13 + 6}
              r={1.5}
              fill="white"
              fillOpacity="0.14"
            />
          )),
        )}
      </svg>
    );
  }

  // waves
  return (
    <svg className={common} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M0 ${52 + i * 14 - offset / 6} Q 25 ${34 + i * 14 - offset / 6} 50 ${52 + i * 14 - offset / 6} T 100 ${52 + i * 14 - offset / 6} V 100 H 0 Z`}
          fill="white"
          fillOpacity={0.08 - i * 0.02}
        />
      ))}
    </svg>
  );
}

/** Circular artwork used for people — artists, hosts, comment authors. */
export function Avatar({
  gradient,
  label,
  imageSrc,
  className,
  pattern = "dots",
  seed,
}: {
  gradient: Gradient;
  label?: string;
  imageSrc?: string;
  className?: string;
  pattern?: ArtPattern;
  seed?: string;
}) {
  return (
    <Artwork
      gradient={gradient}
      imageSrc={imageSrc}
      pattern={pattern}
      seed={seed}
      rounded="rounded-full"
      label={label}
      className={cn("shrink-0", className)}
    />
  );
}
