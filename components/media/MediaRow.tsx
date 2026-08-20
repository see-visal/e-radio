"use client";

import Link from "next/link";
import { useState } from "react";
import { Loader2, Pause, Play } from "lucide-react";

import { cn, stagger } from "@/lib/utils";
import { detailHref } from "@/lib/media";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Artwork } from "@/components/ui/Artwork";
import { Equalizer } from "@/components/ui/Equalizer";
import { MoreMenu, type MenuItem } from "@/components/ui/Menu";
import { ShareSheet } from "@/components/player/PlayerSheets";
import type { Playable } from "@/types";

import { useItemMenu } from "./useItemMenu";

/**
 * The workhorse list row: square art, two lines of text, an optional badge and
 * a "⋮" menu. Trending, new releases, downloads, saved and search all use it.
 */
export function MediaRow({
  item,
  queue,
  index = 0,
  showPlayButton = true,
  extraMenu,
  menuOverride,
  badge,
  href,
  className,
  artworkClassName,
  titleClassName,
  subtitleClassName,
  menuButtonClassName,
}: {
  item: Playable;
  queue?: string[];
  index?: number;
  showPlayButton?: boolean;
  extraMenu?: MenuItem[];
  /** Replaces the default menu entirely (downloads, saved). */
  menuOverride?: MenuItem[];
  badge?: React.ReactNode;
  href?: string;
  className?: string;
  artworkClassName?: string;
  titleClassName?: string;
  subtitleClassName?: string;
  menuButtonClassName?: string;
}) {
  const { play, toggle, current, isPlaying, loading } = usePlayer();
  const [shareOpen, setShareOpen] = useState(false);
  const defaultMenu = useItemMenu(item, extraMenu, () => setShareOpen(true));
  const shareItem = defaultMenu.find((entry) => entry.id === "share");
  const menu = menuOverride
    ? [...menuOverride, ...(shareItem ? [shareItem] : [])]
    : defaultMenu;

  const isCurrent = current?.id === item.id;

  return (
    <>
      <div className="flex min-w-0 items-center gap-3">
        <Link
          href={href ?? detailHref(item)}
          style={{ animationDelay: stagger(index, 40) }}
          className={cn(
            "group flex min-w-0 flex-1 animate-fade-up items-center gap-3 rounded-2xl p-2 transition-colors duration-300",
            "hover:bg-card",
            isCurrent && "bg-brand-50",
            className,
          )}
        >
          <div className="relative shrink-0">
            <Artwork
            gradient={item.cover}
            pattern={item.pattern}
            seed={item.id}
            imageSrc={item.imageSrc}
            rounded="rounded-xl"
              className={cn("h-12 w-12", artworkClassName)}
            />
            {badge}
          </div>

          <div className="min-w-0 flex-1">
            <p className={cn("flex items-center gap-1.5 text-[14px] font-semibold text-ink", titleClassName)}>
              <span className="truncate">{item.title}</span>
              {isCurrent && isPlaying && (
                <Equalizer bars={3} className="h-2.5 shrink-0 text-brand-600" />
              )}
            </p>
            <p className={cn("truncate text-[11.5px] text-ink-faint", subtitleClassName)}>{item.subtitle}</p>
          </div>

          {showPlayButton && (
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                if (isCurrent) toggle();
                else play(item.id, queue);
              }}
              aria-label={isCurrent && isPlaying ? "Pause" : `Play ${item.title}`}
              className={cn(
                "grid h-9 w-9 shrink-0 place-items-center rounded-full transition-all duration-400 ease-spring active:scale-90",
                isCurrent
                  ? "bg-brand-gradient-r text-white shadow-float"
                  : "text-ink-faint opacity-0 group-hover:opacity-100 hover:bg-surface hover:text-brand-600 max-lg:opacity-100",
              )}
            >
              {isCurrent && loading ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              ) : isCurrent && isPlaying ? (
                <Pause className="h-4 w-4 fill-current" aria-hidden />
              ) : (
                <Play className="h-4 w-4 translate-x-px fill-current" aria-hidden />
              )}
            </button>
          )}
        </Link>

        <MoreMenu items={menu} buttonClassName={menuButtonClassName} />
      </div>

      <ShareSheet
        open={shareOpen}
        onClose={() => setShareOpen(false)}
        item={item}
      />
    </>
  );
}

/** The (!) marker on a failed download. */
export function ErrorBadge() {
  return (
    <span
      className="absolute -top-1 -left-1 grid h-4 w-4 place-items-center rounded-full bg-white text-[10px] font-bold text-red-500 ring-2 ring-card"
      aria-label="Download failed"
    >
      !
    </span>
  );
}
