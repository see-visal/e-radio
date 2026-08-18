"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlarmClock,
  Bookmark,
  ChevronLeft,
  Heart,
  Loader2,
  MessageCircle,
  MoreVertical,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Share2,
  SkipBack,
  SkipForward,
} from "lucide-react";

import { cn, formatDuration } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Container } from "@/components/layout/Container";
import { Artwork } from "@/components/ui/Artwork";
import { Waveform } from "@/components/ui/Equalizer";
import { MoreMenu } from "@/components/ui/Menu";
import type { Playable } from "@/types";

import { CommentsSheet, ProgramSheet, ShareSheet } from "./PlayerSheets";

/**
 * Full-screen player. Stacked on a phone exactly as designed; from `lg` the
 * artwork and the controls sit side by side.
 */
export function FullPlayer({
  item,
  ownerName,
  listening,
  followers,
  queue,
}: {
  item: Playable;
  ownerName: string;
  listening: number;
  followers: number;
  queue: string[];
}) {
  const router = useRouter();
  const {
    t,
    isSaved,
    toggleSaved,
    hasReminder,
    toggleReminder,
    showToast,
    addDownload,
    isDownloaded,
  } = useApp();
  const {
    current,
    isPlaying,
    loading,
    elapsed,
    play,
    toggle,
    next,
    previous,
    seek,
    skip,
  } = usePlayer();

  const [liked, setLiked] = useState(false);
  const [sheet, setSheet] = useState<"none" | "program" | "share" | "comments">(
    "none",
  );

  const isCurrent = current?.id === item.id;
  const playingHere = isCurrent && isPlaying;
  const position = isCurrent ? elapsed : 0;
  const saved = isSaved(item.id);
  const reminded = hasReminder(item.id);

  const onPrimary = () => {
    if (isCurrent) toggle();
    else play(item.id, queue);
  };

  const openShare = () => setSheet("share");

  const railButtons = [
    {
      id: "like",
      label: liked ? "Unlike" : "Like",
      icon: (
        <Heart
          className={cn("h-5 w-5 transition-all duration-400 ease-spring", liked && "scale-110 fill-red-500 text-red-500")}
          aria-hidden
        />
      ),
      onClick: () => setLiked((v) => !v),
    },
    {
      id: "comments",
      label: "Comments",
      icon: <MessageCircle className="h-5 w-5" aria-hidden />,
      onClick: () => setSheet("comments"),
    },
    {
      id: "save",
      label: saved ? "Remove from Saved" : "Save",
      icon: (
        <Bookmark
          className={cn("h-5 w-5 transition-all duration-400 ease-spring", saved && "scale-110 fill-white")}
          aria-hidden
        />
      ),
      onClick: () => {
        toggleSaved(item.id);
        showToast(saved ? "Removed from Saved" : "Saved");
      },
    },
    {
      id: "share",
      label: "Share",
      icon: <Share2 className="h-5 w-5" aria-hidden />,
      onClick: openShare,
    },
  ];

  return (
    <div>
      {/* ---- Header ---- */}
      <div className="sticky top-0 z-20 border-b border-line bg-surface/90 backdrop-blur-xl lg:hidden">
        <Container className="flex h-14 items-center gap-2">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="-ml-2 grid h-9 w-9 place-items-center rounded-full text-ink transition-colors hover:bg-card"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <h1 className="min-w-0 flex-1 truncate text-center text-[17px] font-bold text-ink">
            {ownerName}
          </h1>
          <MoreMenu
            label="Program options"
            items={[
              {
                id: "download",
                label: isDownloaded(item.id) ? "Downloaded" : t("download"),
                onSelect: () => {
                  if (!isDownloaded(item.id)) {
                    addDownload(item.id);
                    showToast("Download Started");
                  }
                },
              },
              {
                id: "sheet",
                label: "Program details",
                onSelect: () => setSheet("program"),
              },
            ]}
            buttonClassName="text-ink"
          />
        </Container>
      </div>

      <Container className="pt-4 lg:pt-8">
        <div className="lg:grid lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-14">
          {/* ---- Artwork + overlay ---- */}
          <div className="relative animate-fade-up">
            <Artwork
              gradient={item.cover}
              pattern={item.pattern}
              seed={item.id}
              rounded="rounded-3xl"
              className={cn(
                "aspect-[4/5] w-full shadow-card ring-1 ring-black/5 lg:aspect-square",
                playingHere && "animate-float",
              )}
            />

            {/* Action rail */}
            <div className="absolute top-1/2 right-3 flex -translate-y-1/2 flex-col gap-3">
              {railButtons.map((button, index) => (
                <button
                  key={button.id}
                  type="button"
                  onClick={button.onClick}
                  onPointerUp={
                    button.id === "share"
                      ? (event) => {
                          event.preventDefault();
                          event.stopPropagation();
                          openShare();
                        }
                      : undefined
                  }
                  aria-label={button.label}
                  aria-expanded={button.id === "share" ? sheet === "share" : undefined}
                  style={{ animationDelay: `${index * 60}ms` }}
                  className="glass relative z-30 grid h-10 w-10 touch-manipulation animate-pop-in place-items-center rounded-full text-white ring-1 ring-white/25 transition-transform duration-300 active:scale-90"
                >
                  {button.icon}
                </button>
              ))}
            </div>

            {/* Title overlay */}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5 text-white">
              {item.isLive && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-blink" />
                  Live
                </span>
              )}
              <h2 className="mt-2 text-[22px] leading-tight font-bold">
                {item.title}
              </h2>
              <p className="mt-0.5 text-[12.5px] text-white/80">{item.subtitle}</p>

              <button
                type="button"
                onClick={() => {
                  toggleReminder(item.id);
                  if (!reminded) {
                    showToast("Reminder Set", {
                      label: "Undo",
                      onAction: () => toggleReminder(item.id),
                    });
                  }
                }}
                className={cn(
                  "pointer-events-auto mt-2 flex items-center gap-1.5 text-[12px] transition-colors",
                  reminded ? "text-white" : "text-white/70 hover:text-white",
                )}
              >
                <AlarmClock className="h-3.5 w-3.5" aria-hidden />
                {reminded ? "Reminder on" : t("remindMe")}
              </button>
            </div>
          </div>

          {/* ---- Transport ---- */}
          <div className="mt-6 lg:mt-0">
            {/* Desktop-only titles; the phone shows them over the artwork */}
            <div className="hidden lg:block">
              <p className="text-[11px] font-semibold tracking-[0.2em] text-ink-faint uppercase">
                Now Playing
              </p>
              <h2 className="mt-2 text-[30px] leading-tight font-bold text-ink">
                {item.title}
              </h2>
              <p className="mt-1 text-[14px] text-ink-soft">{item.subtitle}</p>
            </div>

            <Waveform
              active={playingHere}
              className="mt-2 h-14 text-brand-300 lg:mt-8"
            />

            <input
              type="range"
              min={0}
              max={Math.max(1, item.durationSec)}
              value={Math.min(position, item.durationSec)}
              onChange={(event) => seek(Number(event.target.value))}
              disabled={item.isLive}
              aria-label="Seek"
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-line accent-brand-600 disabled:cursor-default"
            />

            <div className="mt-2 flex items-center justify-between text-[12px] text-ink-faint">
              <span className="font-mono tabular-nums">
                {formatDuration(position)}
              </span>
              <span className="font-mono tabular-nums">
                {item.isLive ? "LIVE" : formatDuration(item.durationSec)}
              </span>
            </div>

            <div className="mt-6 flex items-center justify-center gap-5 lg:justify-start lg:gap-7">
              <TransportButton label="Back 10 seconds" onClick={() => skip(-10)}>
                <RotateCcw className="h-5 w-5" aria-hidden />
                <span className="absolute text-[8px] font-bold">10</span>
              </TransportButton>

              <TransportButton label="Previous" onClick={previous}>
                <SkipBack className="h-6 w-6 fill-current" aria-hidden />
              </TransportButton>

              <button
                type="button"
                onClick={onPrimary}
                aria-label={playingHere ? "Pause" : "Play"}
                className="grid h-18 w-18 place-items-center rounded-full bg-brand-gradient-r text-white shadow-float transition-transform duration-400 ease-spring hover:scale-105 active:scale-95"
              >
                {isCurrent && loading ? (
                  <Loader2 className="h-7 w-7 animate-spin" aria-hidden />
                ) : playingHere ? (
                  <Pause className="h-7 w-7 fill-current" aria-hidden />
                ) : (
                  <Play className="h-7 w-7 translate-x-0.5 fill-current" aria-hidden />
                )}
              </button>

              <TransportButton label="Next" onClick={next}>
                <SkipForward className="h-6 w-6 fill-current" aria-hidden />
              </TransportButton>

              <TransportButton label="Forward 10 seconds" onClick={() => skip(10)}>
                <RotateCw className="h-5 w-5" aria-hidden />
                <span className="absolute text-[8px] font-bold">10</span>
              </TransportButton>
            </div>

            {/* Secondary actions, desktop only — the phone has the rail */}
            <div className="mt-8 hidden items-center gap-3 lg:flex">
              <button
                type="button"
                onClick={() => setSheet("program")}
                className="flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-[13.5px] font-semibold text-ink-soft ring-1 ring-line transition-colors hover:text-ink"
              >
                <MoreVertical className="h-4 w-4" aria-hidden />
                Program details
              </button>
              <button
                type="button"
                onClick={() => setSheet("comments")}
                className="flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-[13.5px] font-semibold text-ink-soft ring-1 ring-line transition-colors hover:text-ink"
              >
                <MessageCircle className="h-4 w-4" aria-hidden />
                Comments
              </button>
              <button
                type="button"
                onClick={() => setSheet("share")}
                className="flex items-center gap-2 rounded-full bg-card px-5 py-2.5 text-[13.5px] font-semibold text-ink-soft ring-1 ring-line transition-colors hover:text-ink"
              >
                <Share2 className="h-4 w-4" aria-hidden />
                Share
              </button>
            </div>
          </div>
        </div>
      </Container>

      <ProgramSheet
        open={sheet === "program"}
        onClose={() => setSheet("none")}
        item={item}
        ownerName={ownerName}
        listening={listening}
        followers={followers}
      />
      <ShareSheet
        open={sheet === "share"}
        onClose={() => setSheet("none")}
        item={item}
      />
      <CommentsSheet open={sheet === "comments"} onClose={() => setSheet("none")} />
    </div>
  );
}

function TransportButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="relative grid h-11 w-11 place-items-center rounded-full text-ink-soft transition-transform duration-300 hover:text-ink active:scale-90"
    >
      {children}
    </button>
  );
}
