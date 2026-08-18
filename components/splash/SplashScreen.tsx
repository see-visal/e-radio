"use client";

import { useEffect, useState } from "react";

import { appConfig } from "@/config/app";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/ui/Logo";

const IRIS_EXIT_MS = 650;
/** Just the dissolve. The onboarding takes over the gradient underneath. */
const CUT_EXIT_MS = 560;
const BLANK_MS = 560;

/**
 * Brand splash: the gradient fades up, the glyph pops in with its waveform
 * running, then the wordmark types itself out letter by letter.
 *
 * How it leaves depends on what follows. `holdForCut` dissolves the glyph
 * where it stands and leaves the gradient alone — the page owns that gradient
 * and the onboarding is already sweeping in over it, so there is no cut and no
 * seam, just one backdrop that never blinks. Otherwise it irises out on its own.
 */
export function SplashScreen({
  onExitStart,
  onDone,
  holdForCut = false,
}: {
  /** Fires as the splash starts leaving, so the next screen can mount behind it. */
  onExitStart?: () => void;
  onDone: () => void;
  holdForCut?: boolean;
}) {
  const [stage, setStage] = useState<"blank" | "logo">("blank");
  const [leaving, setLeaving] = useState(false);
  const exitMs = holdForCut ? CUT_EXIT_MS : IRIS_EXIT_MS;

  useEffect(() => {
    const showLogo = setTimeout(() => setStage("logo"), BLANK_MS);
    const exit = setTimeout(() => {
      setLeaving(true);
      onExitStart?.();
    }, appConfig.splashDurationMs);
    const done = setTimeout(onDone, appConfig.splashDurationMs + exitMs);
    return () => {
      clearTimeout(showLogo);
      clearTimeout(exit);
      clearTimeout(done);
    };
  }, [onDone, onExitStart, exitMs]);

  const letters = appConfig.wordmark.split("");

  return (
    <div
      className={cn(
        "fixed inset-0 grid place-items-center overflow-hidden",
        // Stays transparent under a cut so the page's gradient — the same one
        // the onboarding sweeps over — carries through without a seam.
        holdForCut ? "z-40" : "z-50 bg-brand-stage",
        leaving
          ? holdForCut
            ? undefined
            : "animate-curtain-out"
          : "animate-fade-in",
      )}
    >
      {stage === "logo" && (
        <div
          className={cn(
            "relative flex flex-col items-center",
            leaving && holdForCut && "animate-splash-dissolve",
          )}
        >
        {/* Expanding halo rings — `inset-0 m-auto` keeps them on the glyph's
            centre no matter how the flex column lays out. */}
        <div className="relative w-44">
          <span
            className="pointer-events-none absolute inset-0 m-auto h-44 w-44 rounded-full border border-white/25 animate-halo"
            aria-hidden
          />
          <span
            className="pointer-events-none absolute inset-0 m-auto h-44 w-44 rounded-full border border-white/15 animate-halo"
            style={{ animationDelay: "1.3s" }}
            aria-hidden
          />

          <LogoMark
            animated
            className="relative w-28 text-white animate-pop-in drop-shadow-[0_8px_28px_rgba(15,17,40,0.35)]"
          />
        </div>

        <div className="mt-7 flex" aria-label={appConfig.name}>
          {letters.map((letter, index) => (
            <span
              key={`${letter}-${index}`}
              className="animate-fade-up text-[15px] font-medium tracking-[0.42em] text-white"
              style={{ animationDelay: `${420 + index * 70}ms` }}
              aria-hidden
            >
              {letter}
            </span>
          ))}
        </div>
        </div>
      )}

      {stage === "logo" && (
        <div
          className={cn(
            "absolute bottom-16 h-[3px] w-28 overflow-hidden rounded-full bg-white/25",
            leaving && holdForCut && "animate-splash-dissolve",
          )}
        >
          <span
            className="block h-full w-1/3 rounded-full bg-white animate-marquee"
            style={{ animationDuration: "1.4s" }}
          />
        </div>
      )}
    </div>
  );
}
