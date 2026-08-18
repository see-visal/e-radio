"use client";

import { useState } from "react";
import Link from "next/link";
import { Loader2, Pause, Play, User } from "lucide-react";

import { programById } from "@/data/programs";
import { cn, stagger } from "@/lib/utils";
import { detailHref, programToPlayable } from "@/lib/media";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Artwork } from "@/components/ui/Artwork";
import { Equalizer } from "@/components/ui/Equalizer";
import { ProgramSheet } from "@/components/player/PlayerSheets";
import type { Playable } from "@/types";

/** Play / pause disc used on every card. */
function PlayDisc({
  item,
  queue,
  size = "md",
  className,
}: {
  item: Playable;
  queue?: string[];
  size?: "sm" | "md";
  className?: string;
}) {
  const { play, toggle, current, isPlaying, loading } = usePlayer();
  const isCurrent = current?.id === item.id;
  const box = size === "sm" ? "h-8 w-8" : "h-10 w-10";
  const glyph = size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4";

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault();
        if (isCurrent) toggle();
        else play(item.id, queue);
      }}
      aria-label={isCurrent && isPlaying ? "Pause" : `Play ${item.title}`}
      className={cn(
        box,
        "grid place-items-center rounded-full text-white ring-1 ring-white/40 backdrop-blur-md",
        "transition-all duration-400 ease-spring active:scale-90",
        isCurrent
          ? "bg-white text-brand-600 shadow-float"
          : "bg-white/20 group-hover:bg-white group-hover:text-brand-600",
        className,
      )}
    >
      {isCurrent && loading ? (
        <Loader2 className={cn(glyph, "animate-spin")} aria-hidden />
      ) : isCurrent && isPlaying ? (
        <Pause className={cn(glyph, "fill-current")} aria-hidden />
      ) : (
        <Play className={cn(glyph, "translate-x-px fill-current")} aria-hidden />
      )}
    </button>
  );
}

/**
 * Tall poster with the title written over the art — the "For You" grid and the
 * Library "Daily Choice" rail.
 */
export function PosterCard({
  item,
  queue,
  index = 0,
  className,
  compact = false,
}: {
  item: Playable;
  queue?: string[];
  index?: number;
  className?: string;
  compact?: boolean;
}) {
  const { current, isPlaying } = usePlayer();
  const isCurrent = current?.id === item.id;

  return (
    <Link
      href={detailHref(item)}
      style={{ animationDelay: stagger(index, 60) }}
      className={cn(
        "group relative block animate-fade-up overflow-hidden rounded-2xl",
        "transition-transform duration-500 ease-spring hover:-translate-y-1",
        className,
      )}
    >
      <Artwork
        gradient={item.cover}
        pattern={item.pattern}
        seed={item.id}
        rounded="rounded-2xl"
        className="h-full w-full"
      />

      <div
        className={cn(
          "absolute inset-0 flex flex-col justify-end text-white",
          compact ? "p-2.5" : "p-3.5",
        )}
      >
        <p
          className={cn(
            "flex items-center gap-1.5 leading-tight font-bold",
            compact ? "text-[13px]" : "text-[15px]",
          )}
        >
          <span className="line-clamp-2">{item.title}</span>
          {isCurrent && isPlaying && (
            <Equalizer bars={3} className="h-2.5 shrink-0" />
          )}
        </p>
        <p
          className={cn(
            "mt-0.5 truncate text-white/75",
            compact ? "text-[10.5px]" : "text-[12px]",
          )}
        >
          {item.subtitle}
        </p>
      </div>

      <PlayDisc
        item={item}
        queue={queue}
        className="absolute top-3 right-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-lg:opacity-100"
      />
    </Link>
  );
}

/**
 * Square art with the caption underneath — "Recommended programs",
 * "All Hits", "Special by E-Radio".
 */
export function MediaTile({
  item,
  queue,
  index = 0,
  className,
}: {
  item: Playable;
  queue?: string[];
  index?: number;
  className?: string;
}) {
  return (
    <Link
      href={detailHref(item)}
      style={{ animationDelay: stagger(index, 50) }}
      className={cn(
        "group block animate-fade-up transition-transform duration-500 ease-spring hover:-translate-y-1",
        className,
      )}
    >
      <div className="relative">
        <Artwork
          gradient={item.cover}
          pattern={item.pattern}
          seed={item.id}
          rounded="rounded-2xl"
          className="aspect-square w-full"
        />
        <PlayDisc
          item={item}
          queue={queue}
          className="absolute right-2.5 bottom-2.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 max-lg:opacity-100"
        />
      </div>

      <p className="mt-2 line-clamp-2 text-[13.5px] leading-snug font-semibold text-ink">
        {item.title}
      </p>
      <p className="mt-0.5 truncate text-[11.5px] text-ink-faint">{item.subtitle}</p>
    </Link>
  );
}

/** Small horizontal card — the "Jump back in" grid. Navigation only; the
 * design gives these no play button. */
export function CompactCard({
  item,
  index = 0,
  className,
  showProfile = false,
}: {
  item: Playable;
  index?: number;
  className?: string;
  showProfile?: boolean;
}) {
  const { current, isPlaying } = usePlayer();
  const isCurrent = current?.id === item.id;
  const [profileOpen, setProfileOpen] = useState(false);

  const ownerId = item.ownerHref?.startsWith("/program/")
    ? item.ownerHref.slice("/program/".length)
    : item.kind === "program"
      ? item.id
      : undefined;
  const owner = ownerId ? programById.get(ownerId) : undefined;

  return (
    <>
      <div className="group relative min-w-0">
        <Link
          href={detailHref(item)}
          style={{ animationDelay: stagger(index, 50) }}
          className={cn(
            "group flex min-w-0 animate-fade-up items-center gap-2.5 overflow-hidden rounded-xl bg-card pr-3 ring-1 ring-line",
            "transition-all duration-400 ease-out-expo hover:-translate-y-0.5 hover:shadow-card",
            isCurrent && "ring-2 ring-brand-400/60",
            className,
          )}
        >
          <Artwork
            gradient={item.cover}
            pattern={item.pattern}
            seed={item.id}
            rounded="rounded-none"
            className="h-14 w-14 shrink-0"
          />
          <span className="min-w-0 flex-1 py-2">
            <span className="flex items-center gap-1.5">
              <span className="truncate text-[13px] font-semibold text-ink">
                {item.title}
              </span>
              {isCurrent && isPlaying && (
                <Equalizer bars={3} className="h-2.5 shrink-0 text-brand-600" />
              )}
            </span>
            <span className="block truncate text-[11px] text-ink-faint">
              {item.subtitle}
            </span>
          </span>
        </Link>

        {showProfile && owner && (
          <button
            type="button"
            aria-label={`Open ${owner.title} profile`}
            onClick={() => setProfileOpen(true)}
            className="absolute top-1/2 right-1.5 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full bg-card/90 text-ink-faint opacity-0 shadow-card ring-1 ring-line transition-all duration-300 hover:text-brand-600 group-hover:opacity-100 max-lg:opacity-100"
          >
            <User className="h-4 w-4" aria-hidden />
          </button>
        )}
      </div>

      {showProfile && owner && (
        <ProgramSheet
          open={profileOpen}
          onClose={() => setProfileOpen(false)}
          item={programToPlayable(owner)}
          ownerName={owner.title}
          listening={owner.listening}
          followers={owner.followers}
        />
      )}
    </>
  );
}
