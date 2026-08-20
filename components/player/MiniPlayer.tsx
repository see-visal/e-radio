"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Loader2, Pause, Play, X } from "lucide-react";

import { cn } from "@/lib/utils";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Artwork } from "@/components/ui/Artwork";
import { Equalizer } from "@/components/ui/Equalizer";

/**
 * The gradient bar that rides above the tab bar once something is on air.
 * Hidden on the full player screen, which already shows the same controls.
 */
export function MiniPlayer() {
  const pathname = usePathname();
  const { current, isPlaying, loading, elapsed, toggle, stop } = usePlayer();

  if (!current || pathname.startsWith("/play/")) return null;

  const progress = current.isLive
    ? 0
    : Math.min(100, (elapsed / Math.max(1, current.durationSec)) * 100);

  return (
    <div className="pointer-events-auto animate-slide-up px-3 pb-2">
      <div className="relative overflow-hidden rounded-2xl bg-brand-gradient-r shadow-float">
        {/* Live streams loop a sweep; finite items fill a real progress bar. */}
        <span className="absolute inset-x-0 top-0 h-[3px] overflow-hidden bg-white/20">
          {current.isLive ? (
            <span
              className={cn(
                "block h-full w-1/3 rounded-full bg-white/80",
                isPlaying ? "animate-marquee" : "opacity-40",
              )}
              style={{ animationDuration: "2.6s" }}
            />
          ) : (
            <span
              className="block h-full rounded-full bg-white/80 transition-[width] duration-1000 ease-linear"
              style={{ width: `${progress}%` }}
            />
          )}
        </span>

        <div className="flex items-center gap-3 p-2.5 text-white">
          <Link
            href={`/play/${current.id}`}
            aria-label={`Open ${current.title}`}
            className="shrink-0 transition-transform duration-300 active:scale-95"
          >
            <Artwork
              gradient={current.cover}
              pattern={current.pattern}
              seed={current.id}
              imageSrc={current.imageSrc}
              rounded="rounded-xl"
              className="h-11 w-11 ring-1 ring-white/25"
            />
          </Link>

          <Link href={`/play/${current.id}`} className="min-w-0 flex-1">
            <p className="flex items-center gap-1.5 truncate text-[13.5px] font-bold">
              <span className="truncate">{current.title}</span>
              {isPlaying && <Equalizer bars={3} className="h-2.5 shrink-0" />}
            </p>
            <p className="truncate text-[11.5px] text-white/75">
              {loading ? "Buffering stream…" : current.subtitle}
            </p>
          </Link>

          <button
            type="button"
            onClick={() => toggle()}
            aria-label={isPlaying ? "Pause" : "Play"}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/20 ring-1 ring-white/30 transition-transform duration-300 ease-spring active:scale-90"
          >
            {loading ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            ) : isPlaying ? (
              <Pause className="h-4 w-4 fill-current" aria-hidden />
            ) : (
              <Play className="h-4 w-4 translate-x-px fill-current" aria-hidden />
            )}
          </button>

          <button
            type="button"
            onClick={stop}
            aria-label="Stop playback"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white/70 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
