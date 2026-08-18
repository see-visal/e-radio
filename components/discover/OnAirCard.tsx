"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, Pause, Play, Share2 } from "lucide-react";

import { cn, formatCount } from "@/lib/utils";
import { programToPlayable } from "@/lib/media";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Artwork } from "@/components/ui/Artwork";
import { Waveform } from "@/components/ui/Equalizer";
import { ShareSheet } from "@/components/player/PlayerSheets";
import type { Program } from "@/types";

/** The hero card that opens Discover — whatever is on air right now. */
export function OnAirCard({
  program,
  queue,
  className,
}: {
  program: Program;
  queue?: string[];
  className?: string;
}) {
  const { play, toggle, current, isPlaying, loading } = usePlayer();
  const [shareOpen, setShareOpen] = useState(false);
  const item = programToPlayable(program);
  const isCurrent = current?.id === program.id;
  const playingHere = isCurrent && isPlaying;

  return (
    <>
      <div
        className={cn(
          "group relative block animate-fade-up overflow-hidden rounded-3xl",
          "transition-transform duration-500 ease-spring hover:-translate-y-1",
          className,
        )}
      >
      <Link href={`/play/${program.id}`} className="relative block h-full">
      <Artwork
        gradient={program.cover}
        pattern={program.pattern}
        seed={program.id}
        rounded="rounded-3xl"
        position="absolute"
        className="inset-0 h-full w-full"
      />

      <Waveform
        active={playingHere}
        className="absolute inset-x-6 top-1/2 h-10 -translate-y-1/2 text-white/25"
      />

      <div className="relative flex h-full flex-col justify-between p-5 text-white lg:p-7">
        <div className="flex items-start justify-between gap-3">
          {program.isLive && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-blink" />
              Live
            </span>
          )}
          <span className="rounded-full bg-black/30 px-2.5 py-1 text-[11px] font-medium backdrop-blur-md">
            {formatCount(program.listening)} listening
          </span>
        </div>

        <div>
          <h3 className="text-[22px] leading-tight font-bold lg:text-[28px]">
            {program.title}
          </h3>
          <p className="mt-0.5 text-[12.5px] text-white/80 lg:text-[14px]">
            {program.category} • {program.start} - {program.end}
          </p>

          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                if (isCurrent) toggle();
                else play(item.id, queue);
              }}
              aria-label={playingHere ? "Pause" : `Play ${program.title}`}
              className="grid h-12 w-12 place-items-center rounded-full bg-white text-brand-600 shadow-float transition-transform duration-400 ease-spring group-hover:scale-105 active:scale-95"
            >
              {isCurrent && loading ? (
                <Loader2 className="h-5 w-5 animate-spin" aria-hidden />
              ) : playingHere ? (
                <Pause className="h-5 w-5 fill-current" aria-hidden />
              ) : (
                <Play className="h-5 w-5 translate-x-px fill-current" aria-hidden />
              )}
            </button>
            <span className="text-[12.5px] text-white/75">{program.host}</span>
          </div>
        </div>
      </div>
      </Link>
      <button
        type="button"
        onClick={() => setShareOpen(true)}
        aria-label={`Share ${program.title}`}
        className="absolute right-5 bottom-5 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/20 text-white ring-1 ring-white/30 transition-transform duration-300 active:scale-90"
      >
        <Share2 className="h-4 w-4" aria-hidden />
      </button>
      </div>

      <ShareSheet
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        item={item}
      />
    </>
  );
}
