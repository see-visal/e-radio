"use client";

import Link from "next/link";
import { Loader2, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";
import { programToPlayable } from "@/lib/media";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Artwork } from "@/components/ui/Artwork";
import type { Program } from "@/types";

/** The hero card that opens Discover — whatever is on air right now. */
export function OnAirCard({
  program,
  queue,
  className,
  showPlayButton = true,
}: {
  program: Program;
  queue?: string[];
  className?: string;
  showPlayButton?: boolean;
}) {
  const { play, toggle, current, isPlaying, loading } = usePlayer();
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

          <div
            className="pointer-events-none absolute right-6 bottom-5 z-10 flex h-7 w-9 items-end justify-between"
            aria-hidden
          >
            {[38, 62, 100, 72, 46].map((height, index) => (
              <span
                key={height}
                className="w-0.5 origin-bottom rounded-full bg-brand-400 shadow-[0_0_4px_rgba(139,92,246,0.75)] animate-eq"
                style={{
                  height: `${height}%`,
                  animationDelay: `${index * 120}ms`,
                }}
              />
            ))}
          </div>

          <div className="relative flex h-full flex-col justify-between p-5 text-white lg:p-7">
        <div className="flex justify-end">
          {program.isLive && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-3.5 py-1.5 text-[14px] font-semibold uppercase shadow-card md:px-4 md:py-2 md:text-[18px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white md:h-2 md:w-2" />
              Live
            </span>
          )}
        </div>

        <div>
          <h3 className="text-[28px] leading-tight font-semibold lg:text-[40px]">
            {program.title}
          </h3>
          <p className="mt-2 text-[18px] text-white/80 lg:text-[30px]">
            {program.category} • {program.start} - {program.end}
          </p>

          <div className="mt-5 flex items-center gap-3">
            {showPlayButton && (
              <button
                type="button"
                onClick={(event) => {
                  event.preventDefault();
                  if (isCurrent) toggle();
                  else play(item.id, queue);
                }}
                aria-label={playingHere ? "Pause" : `Play ${program.title}`}
                className="grid h-11 w-11 place-items-center rounded-full bg-brand-500 text-white shadow-float transition-transform duration-300 ease-spring group-hover:scale-105 active:scale-95 md:h-14 md:w-14"
                  >
                    {isCurrent && loading ? (
                      <Loader2 className="h-5 w-5 animate-spin md:h-6 md:w-6" aria-hidden />
                    ) : playingHere ? (
                      <Pause className="h-5 w-5 fill-current md:h-6 md:w-6" aria-hidden />
                    ) : (
                      <Play className="h-5 w-5 translate-x-px fill-current md:h-6 md:w-6" aria-hidden />
                    )}
                  </button>
                )}
                <span className="text-[16px] font-semibold md:text-[20px]">Listen Live</span>
          </div>
        </div>
          </div>
        </Link>
      </div>
    </>
  );
}
