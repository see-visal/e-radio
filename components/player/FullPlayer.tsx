"use client";

import { useEffect, useState } from "react";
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

  const onBack = () => {
    if (window.history.length > 1) router.back();
    else router.replace("/discover");
  };

  useEffect(() => {
    if (item.isLive && current?.id !== item.id) {
      play(item.id, queue);
    }
  }, [current?.id, item.id, item.isLive, play, queue]);

  const openShare = () => setSheet("share");

  const railButtons = [
    {
      id: "like",
      label: liked ? "Unlike" : "Like",
      icon: (
        <Heart
          className={cn("h-6 w-6 transition-all duration-400 ease-spring", liked && "scale-110 fill-red-500 text-red-500")}
          aria-hidden
        />
      ),
      onClick: () => setLiked((v) => !v),
    },
    {
      id: "comments",
      label: "Comments",
      icon: <MessageCircle className="h-6 w-6" aria-hidden />,
      onClick: () => setSheet("comments"),
    },
    {
      id: "save",
      label: saved ? "Remove from Saved" : "Save",
      icon: (
        <Bookmark
          className={cn("h-6 w-6 transition-all duration-400 ease-spring", saved && "scale-110 fill-white")}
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
      icon: <Share2 className="h-6 w-6" aria-hidden />,
      onClick: openShare,
    },
  ];

  return (
    <div className="isolate min-h-dvh w-screen max-w-none overflow-x-hidden bg-surface lg:overflow-visible">
      {/* ---- Header ---- */}
      <div className="relative z-50 sticky top-0 border-b border-line/80 bg-surface/95 backdrop-blur-xl lg:hidden">
        <Container
          className={cn(
            "flex h-[63px] items-center gap-2 !px-4",
          )}
        >
            <button
              type="button"
              onClick={onBack}
              aria-label="Go back"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-black/5 active:scale-95"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden />
            </button>
            <h1
              className={cn(
                "min-w-0 flex-1 truncate text-center font-semibold tracking-tight text-ink",
                "text-[20px]",
              )}
            >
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
              buttonClassName="!h-10 !w-10 text-ink"
            />
        </Container>
      </div>

      <Container className="!mx-0 !w-screen !max-w-none !px-0 pt-0">
        <div className="lg:grid lg:grid-cols-[minmax(0,440px)_minmax(0,1fr)] lg:items-start lg:gap-10 xl:gap-14">
          {/* ---- Artwork + overlay ---- */}
          <div className="relative animate-fade-up">
            <Artwork
              gradient={item.cover}
              pattern={item.pattern}
              seed={item.id}
              imageSrc={item.imageSrc}
              rounded="rounded-none lg:rounded-3xl"
              className={cn(
                "w-screen max-w-none shadow-none ring-0 lg:aspect-square lg:h-auto lg:w-full lg:shadow-card lg:ring-1 lg:ring-black/5",
                "h-[calc(100dvh-203px)]",
                playingHere && "animate-float",
              )}
            />

            <span
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-64 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
              aria-hidden
            />

            {/* Action rail */}
            <div
              className={cn(
                "absolute top-auto flex translate-y-0 flex-col lg:top-1/2 lg:right-3 lg:bottom-auto lg:-translate-y-1/2",
                "right-[19px] bottom-5 gap-1",
              )}
            >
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
                  className={cn(
                    "relative z-30 grid h-10 w-10 touch-manipulation animate-pop-in place-items-center rounded-full bg-black/10 text-white shadow-[0_4px_14px_rgba(0,0,0,0.12)] backdrop-blur-[2px] ring-0 transition-transform duration-300 active:scale-90 lg:glass lg:h-10 lg:w-10 lg:ring-1 lg:ring-white/25",
                  )}
                >
                  {button.icon}
                </button>
              ))}
            </div>

            {/* Title overlay */}
            <div
              className={cn(
                "pointer-events-none absolute inset-x-0 bottom-0 z-20 max-w-[82%] text-white",
                "p-5",
              )}
            >
              {item.isLive && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-red-500 px-2.5 py-1 text-[10px] font-semibold tracking-[0.1em] uppercase shadow-[0_4px_12px_rgba(239,68,68,0.28)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-white animate-blink" />
                  Live
                </span>
              )}
              <h2
                className={cn(
                  "mt-2 leading-tight font-semibold tracking-tight drop-shadow-[0_2px_5px_rgba(0,0,0,0.35)]",
                  "text-[20px]",
                )}
              >
                {item.title}
              </h2>
              <p
                className={cn(
                  "mt-1 font-medium tracking-[0.01em] text-white/85 drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)]",
                  "text-[14px]",
                )}
              >
                {item.subtitle}
              </p>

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
                  "pointer-events-auto mt-2 flex items-center gap-1.5 transition-colors",
                  "text-[12px] font-medium",
                  reminded ? "text-white" : "text-white/70 hover:text-white",
                )}
              >
                <AlarmClock className="h-3.5 w-3.5" aria-hidden />
                {reminded ? "Reminder on" : t("remindMe")}
              </button>
            </div>
          </div>

          {/* ---- Transport ---- */}
          <div
            className={cn(
              "relative z-40 mt-0 flex w-screen pointer-events-auto flex-col border-t border-white/20 bg-gradient-to-b from-[#bcbcbc] via-[#8f8f8f] to-[#262626] text-white shadow-[0_-14px_30px_rgba(15,23,42,0.18)] lg:mt-0 lg:min-h-0 lg:w-full lg:border-0 lg:bg-transparent lg:p-0 lg:text-ink lg:shadow-none",
              "min-h-[140px] px-4 pt-1 pb-3",
            )}
          >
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
              className="hidden h-14 text-brand-300 lg:mt-8 lg:flex"
            />

            <input
              type="range"
              min={0}
              max={Math.max(1, item.durationSec)}
              value={Math.min(position, item.durationSec)}
              onChange={(event) => seek(Number(event.target.value))}
              disabled={item.isLive}
              aria-label="Seek"
              className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-white/50 accent-white disabled:cursor-default lg:bg-line lg:accent-brand-600"
            />

            <div className="mt-2 flex items-center justify-between text-[13px] text-white/80 lg:text-[12px] lg:text-ink-faint">
              <span className="font-mono tabular-nums">
                {formatDuration(position)}
              </span>
              <span className="font-mono tabular-nums">
                {item.isLive ? "LIVE" : formatDuration(item.durationSec)}
              </span>
            </div>

            <div
              className={cn(
                "flex items-center justify-between gap-4 lg:justify-start lg:gap-7",
                "mt-auto lg:mt-6",
              )}
            >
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
                className={cn(
                  "relative z-50 grid shrink-0 touch-manipulation place-items-center rounded-full bg-white text-ink shadow-[0_10px_28px_rgba(15,23,42,0.3)] transition-transform duration-400 ease-spring hover:scale-105 active:scale-95 lg:h-18 lg:w-18 lg:bg-brand-gradient-r lg:text-white",
                  "h-16 w-16",
                )}
              >
                {isCurrent && loading ? (
                  <Loader2 className="h-7 w-7 animate-spin" aria-hidden />
                ) : playingHere ? (
                  <Pause
                    className={cn(
                      "fill-current",
                      "h-6 w-6",
                    )}
                    aria-hidden
                  />
                ) : (
                  <Play
                    className={cn(
                      "translate-x-0.5 fill-current",
                      "h-6 w-6",
                    )}
                    aria-hidden
                  />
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
  className,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "relative grid h-11 w-11 place-items-center rounded-full text-white transition-transform duration-300 hover:text-white active:scale-90 lg:text-ink-soft lg:hover:text-ink",
        className,
      )}
    >
      {children}
    </button>
  );
}
