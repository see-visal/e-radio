"use client";

import Link from "next/link";
import {
  Bookmark,
  Loader2,
  Maximize2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";

import { cn, formatDuration } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Artwork } from "@/components/ui/Artwork";
import { Equalizer } from "@/components/ui/Equalizer";
import { LogoMark } from "@/components/ui/Logo";

/**
 * Desktop transport docked to the bottom of the content column. It stays
 * mounted while idle so the page never reflows when playback starts.
 */
export function PlayerBar() {
  const {
    current,
    isPlaying,
    loading,
    elapsed,
    volume,
    muted,
    toggle,
    next,
    previous,
    seek,
    setVolume,
    toggleMute,
  } = usePlayer();
  const { isSaved, toggleSaved } = useApp();

  const saved = current ? isSaved(current.id) : false;
  const duration = current?.durationSec ?? 0;

  return (
    <div className="fixed right-0 bottom-0 left-0 z-40 hidden border-t border-line bg-card/95 backdrop-blur-xl lg:block lg:left-66">
      <div className="mx-auto grid h-22 max-w-[1400px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-6 px-8">
        {/* ---- Now playing ---- */}
        {current ? (
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href={`/play/${current.id}`}
              className="shrink-0 transition-transform duration-400 ease-spring hover:-translate-y-0.5"
            >
              <Artwork
                gradient={current.cover}
                pattern={current.pattern}
                seed={current.id}
                imageSrc={current.imageSrc}
                rounded="rounded-xl"
                className="h-13 w-13"
              />
            </Link>

            <div className="min-w-0">
              <Link
                href={`/play/${current.id}`}
                className="flex items-center gap-1.5 text-[13.5px] font-semibold text-ink hover:underline"
              >
                <span className="truncate">{current.title}</span>
                {isPlaying && (
                  <Equalizer bars={3} className="h-2.5 shrink-0 text-brand-600" />
                )}
              </Link>
              <p className="truncate text-[11.5px] text-ink-faint">
                {loading ? "Buffering stream…" : current.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => toggleSaved(current.id)}
              aria-label={saved ? "Remove from Saved" : "Save"}
              aria-pressed={saved}
              className="ml-1 grid h-9 w-9 shrink-0 place-items-center rounded-full text-ink-faint transition-colors hover:bg-surface"
            >
              <Bookmark
                className={cn(
                  "h-4.5 w-4.5 transition-all duration-400 ease-spring",
                  saved && "scale-110 fill-brand-600 text-brand-600",
                )}
                aria-hidden
              />
            </button>
          </div>
        ) : (
          <div className="flex min-w-0 items-center gap-3 text-ink-faint">
            <span className="grid h-13 w-13 shrink-0 place-items-center rounded-xl bg-surface">
              <LogoMark className="w-[52%] text-ink-faint" />
            </span>
            <div className="min-w-0">
              <p className="text-[13.5px] font-semibold text-ink-soft">
                Nothing playing
              </p>
              <p className="truncate text-[11.5px]">
                Pick a program to start listening.
              </p>
            </div>
          </div>
        )}

        {/* ---- Transport + scrubber ---- */}
        <div className="flex w-[420px] flex-col items-center gap-1">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={previous}
              disabled={!current}
              aria-label="Previous"
              className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-transform duration-300 hover:text-ink active:scale-90 disabled:opacity-35"
            >
              <SkipBack className="h-5 w-5 fill-current" aria-hidden />
            </button>

            <button
              type="button"
              onClick={() => toggle()}
              disabled={!current}
              aria-label={isPlaying ? "Pause" : "Play"}
              className="grid h-12 w-12 place-items-center rounded-full bg-brand-gradient-r text-white shadow-float transition-transform duration-400 ease-spring hover:scale-105 active:scale-95 disabled:opacity-40 disabled:shadow-none"
            >
              {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              ) : isPlaying ? (
                <Pause className="h-5 w-5 fill-current" aria-hidden />
              ) : (
                <Play className="h-5 w-5 translate-x-px fill-current" aria-hidden />
              )}
            </button>

            <button
              type="button"
              onClick={next}
              disabled={!current}
              aria-label="Next"
              className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-transform duration-300 hover:text-ink active:scale-90 disabled:opacity-35"
            >
              <SkipForward className="h-5 w-5 fill-current" aria-hidden />
            </button>
          </div>

          <div className="flex w-full items-center gap-2.5 text-[11px] text-ink-faint">
            <span className="w-11 shrink-0 text-right font-mono tabular-nums">
              {formatDuration(elapsed)}
            </span>
            <input
              type="range"
              min={0}
              max={Math.max(1, duration)}
              value={Math.min(elapsed, duration)}
              onChange={(event) => seek(Number(event.target.value))}
              disabled={!current || current.isLive}
              aria-label="Seek"
              className="h-1 min-w-0 flex-1 cursor-pointer appearance-none rounded-full bg-line accent-brand-600 disabled:cursor-default"
            />
            <span className="w-11 shrink-0 font-mono tabular-nums">
              {current?.isLive ? "LIVE" : formatDuration(duration)}
            </span>
          </div>
        </div>

        {/* ---- Volume + expand ---- */}
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute" : "Mute"}
            className="shrink-0 text-ink-soft transition-transform duration-300 hover:text-ink active:scale-90"
          >
            {muted || volume === 0 ? (
              <VolumeX className="h-4.5 w-4.5" aria-hidden />
            ) : (
              <Volume2 className="h-4.5 w-4.5" aria-hidden />
            )}
          </button>

          <input
            type="range"
            min={0}
            max={100}
            value={Math.round((muted ? 0 : volume) * 100)}
            onChange={(event) => setVolume(Number(event.target.value) / 100)}
            aria-label="Volume"
            className="h-1.5 w-28 cursor-pointer appearance-none rounded-full bg-line accent-brand-600"
          />

          {current && (
            <Link
              href={`/play/${current.id}`}
              aria-label="Open full player"
              className="grid h-9 w-9 place-items-center rounded-full text-ink-soft transition-colors hover:bg-surface hover:text-ink"
            >
              <Maximize2 className="h-4 w-4" aria-hidden />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
