"use client";

import Link from "next/link";

import { cn, stagger } from "@/lib/utils";
import { Artwork, Avatar } from "@/components/ui/Artwork";
import { MoreMenu, type MenuItem } from "@/components/ui/Menu";
import type { AmbientMood, Artist } from "@/types";

/** Colour block with the mood written across it — the Ambient Music grid. */
export function MoodTile({
  mood,
  index = 0,
  className,
}: {
  mood: AmbientMood;
  index?: number;
  className?: string;
}) {
  return (
    <Link
      href={`/library/ambient/${mood.id}`}
      aria-label={mood.label}
      style={{ animationDelay: stagger(index, 50) }}
      className={cn(
        "group relative block animate-fade-up overflow-hidden rounded-2xl",
        "transition-transform duration-500 ease-spring hover:-translate-y-1",
        className,
      )}
    >
      <Artwork
        gradient={mood.cover}
        pattern={mood.pattern}
        seed={mood.id}
        imageSrc={mood.imageSrc}
        rounded="rounded-2xl"
        className="h-full w-full"
      />
    </Link>
  );
}

/** Circular artist chip used in the Library "Song" rail. */
export function ArtistChip({
  artist,
  index = 0,
  className,
  avatarClassName,
  labelClassName,
}: {
  artist: Artist;
  index?: number;
  className?: string;
  avatarClassName?: string;
  labelClassName?: string;
}) {
  return (
    <Link
      href={`/artist/${artist.id}`}
      style={{ animationDelay: stagger(index, 50) }}
      className={cn(
        "flex w-20 shrink-0 animate-fade-up snap-start flex-col items-center gap-2 transition-transform duration-500 ease-spring hover:-translate-y-1",
        className,
      )}
    >
      <Avatar
        gradient={artist.cover}
        imageSrc={artist.imageSrc}
        pattern={artist.pattern}
        seed={artist.id}
        label={artist.name
          .split(" ")
          .map((w) => w[0])
          .join("")}
        className={cn("h-16 w-16 text-[15px]", avatarClassName)}
      />
      <span
        className={cn(
          "line-clamp-2 text-center text-[12px] font-medium text-ink",
          labelClassName,
        )}
      >
        {artist.name}
      </span>
    </Link>
  );
}

/** Full-width artist row — the "Song" listing page. */
export function ArtistRow({
  artist,
  index = 0,
  menu,
}: {
  artist: Artist;
  index?: number;
  menu?: MenuItem[];
}) {
  return (
    <Link
      href={`/artist/${artist.id}`}
      style={{ animationDelay: stagger(index, 45) }}
      className="flex min-w-0 animate-fade-up items-center gap-3 rounded-2xl p-2 transition-colors duration-300 hover:bg-card"
    >
      <Avatar
        gradient={artist.cover}
        imageSrc={artist.imageSrc}
        pattern={artist.pattern}
        seed={artist.id}
        label={artist.name
          .split(" ")
          .map((w) => w[0])
          .join("")}
        className="h-12 w-12 text-[13px]"
      />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-bold text-ink">
          {artist.name}
        </span>
        <span className="block text-[12px] text-ink-faint">
          {artist.albums} Album
        </span>
      </span>
      {menu && <MoreMenu items={menu} />}
    </Link>
  );
}
