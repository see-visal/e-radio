"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

import { appConfig, onboardingSlides } from "@/config/app";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { LogoMark } from "@/components/ui/Logo";
import { Waveform } from "@/components/ui/Equalizer";

import { Dots } from "./Dots";
import { TopicPicker } from "./TopicPicker";
import { OnboardingVisual } from "./OnboardingVisual";

const SWIPE_THRESHOLD = 48;
const SHEET_EXIT_FALLBACK_MS = 700;

/**
 * Four-slide intro.
 *
 * Phone: the brand gradient is a fixed stage owned by the page behind us. The
 * only thing that moves is a white sheet — it sweeps in from off-screen top
 * right, lands full-bleed for a beat, then retracts to a slight slant that
 * uncovers the gradient footer holding the copy, CTA and pagination.
 *
 * The headline is rendered twice at the same coordinates, white and dark. It
 * never moves; the two copies cross-fade as the edge of the sheet passes over
 * it, so one line of type appears to sit on both surfaces at once. That is the
 * move the reference recording is built around.
 *
 * Web (lg+): a split screen — brand panel on the left, slide content on the
 * right. Same state, same slides, no sheet.
 */
export function OnboardingFlow({ onFinish }: { onFinish: () => void }) {
  const { topics, toggleTopic } = useApp();
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [leaving, setLeaving] = useState(false);
  /** The full sweep is a launch move. Later slides only swap their contents. */
  const [launched, setLaunched] = useState(false);
  const dragStart = useRef<number | null>(null);
  const finishStarted = useRef(false);

  const slide = onboardingSlides[index];
  const isLast = index === onboardingSlides.length - 1;
  const needsGenre = slide.visual === "genres";
  const ctaVisible = Boolean(slide.cta) && (!needsGenre || topics.length > 0);

  const goTo = useCallback((next: number) => {
    const clamped = Math.max(0, Math.min(onboardingSlides.length - 1, next));
    setIndex((current) => {
      if (clamped === current) return current;
      setDirection(clamped > current ? 1 : -1);
      setLaunched(true);
      return clamped;
    });
  }, []);

  const finish = useCallback(() => {
    if (leaving || finishStarted.current) return;
    setLeaving(true);
  }, [leaving]);

  /* The animation event is the preferred hand-off, but a timeout keeps Skip
     usable if a browser drops the event or reduced-motion collapses the CSS
     animation to a near-zero duration. */
  useEffect(() => {
    if (!leaving) return;
    const fallback = window.setTimeout(() => {
      if (finishStarted.current) return;
      finishStarted.current = true;
      onFinish();
    }, SHEET_EXIT_FALLBACK_MS);
    return () => window.clearTimeout(fallback);
  }, [leaving, onFinish]);

  /** The sheet leaving the screen is what ends the flow, so it owns the call. */
  const handleSheetAnimationEnd = (event: React.AnimationEvent<HTMLDivElement>) => {
    if (leaving && event.animationName === "sheet-sweep-out") {
      if (finishStarted.current) return;
      finishStarted.current = true;
      onFinish();
    }
  };

  const advance = useCallback(() => {
    if (isLast) {
      finish();
      return;
    }
    goTo(index + 1);
  }, [finish, goTo, index, isLast]);

  const onPointerDown = (event: React.PointerEvent) => {
    dragStart.current = event.clientX;
  };

  const onPointerUp = (event: React.PointerEvent) => {
    if (dragStart.current === null) return;
    const delta = event.clientX - dragStart.current;
    dragStart.current = null;
    if (Math.abs(delta) < SWIPE_THRESHOLD) return;
    goTo(index + (delta < 0 ? 1 : -1));
  };

  /* ---------------- motion assignment ---------------- */

  const swap =
    direction === 1
      ? "animate-stage-content-forward"
      : "animate-stage-content-reverse";

  const sheetMotion = leaving
    ? "animate-sheet-sweep-out"
    : launched
      ? "brand-sheet--idle"
      : "brand-sheet--enter";

  const iconMotion = launched ? cn("stage-icon--idle", swap) : "stage-icon--enter";

  /* On launch the headline is duotone: `lead` is the white copy on the
     gradient, `ink` the dark copy for the span the sheet covers it. Once the
     flow is running the sheet no longer moves, so only the white copy is ever
     visible and it simply swaps with the slide. */
  const leadMotion = launched ? swap : "animate-stage-copy-lead";
  const inkMotion = launched ? "opacity-0" : "animate-stage-copy-ink";
  const chromeMotion = launched ? swap : "animate-stage-chrome-in";
  const footerMotion = launched ? swap : "animate-stage-footer-in";

  /** Rendered twice — on the gradient footer (mobile) and in-panel (web). */
  const cta = (
    <div className="flex h-14 items-center justify-center">
      {ctaVisible ? (
        <button
          type="button"
          onClick={advance}
          className={cn(
            "flex h-14 w-full items-center justify-center gap-3 rounded-full text-lg font-semibold",
            "transition-transform duration-300 ease-spring active:scale-[0.97]",
            isLast
              ? "bg-white text-brand-600 shadow-[0_18px_40px_-18px_rgba(6,10,40,0.7)] lg:bg-brand-gradient-r lg:text-white lg:shadow-float"
              : "bg-brand-gradient-r text-white shadow-float ring-1 ring-white/30 lg:ring-0",
          )}
        >
          {slide.cta}
          {isLast && <ArrowRight className="h-5 w-5" aria-hidden />}
        </button>
      ) : (
        <button
          type="button"
          onClick={advance}
          className={cn(
            "glass flex h-12 items-center gap-2 rounded-full px-6 text-[15px] font-semibold text-white ring-1 ring-white/25",
            "transition-transform duration-300 active:scale-95",
            "lg:bg-brand-gradient-r lg:text-white lg:shadow-float lg:ring-0 lg:backdrop-blur-none",
          )}
        >
          Next
          <ArrowRight className="h-4 w-4" aria-hidden />
        </button>
      )}
    </div>
  );

  return (
    <div
      className="relative flex min-h-dvh flex-col overflow-hidden lg:grid lg:grid-cols-2 lg:bg-brand-stage"
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => (dragStart.current = null)}
    >
      <span
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-white/15 blur-3xl"
        aria-hidden
      />

      {/* ---------- Brand panel (web only) ---------- */}
      <aside className="relative z-10 hidden flex-col justify-between p-14 text-white lg:flex">
        <div className="flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
            <LogoMark animated className="w-[58%] text-white" />
          </span>
          <span className="text-[15px] font-semibold tracking-[0.3em] uppercase">
            {appConfig.wordmark}
          </span>
        </div>

        <div className="max-w-md">
          <h2 className="text-[44px] leading-[1.08] font-bold tracking-tight">
            Thousands of stations. One tap away.
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-white/75">
            Set up your account in four quick steps and E-Radio will keep your
            favourites ready every time you open it.
          </p>
          <Waveform active className="mt-10 h-14 w-72 text-white/35" />
        </div>

        <Dots count={onboardingSlides.length} active={index} onSelect={goTo} />
      </aside>

      {/* ---------- Mobile stage: a white sheet over the gradient ---------- */}
      <div className="relative z-10 flex min-h-dvh flex-1 flex-col lg:contents">
        {/* The sheet region on a phone; the content panel on the web layout. */}
        <div className="relative flex min-h-0 flex-1 flex-col lg:z-10 lg:justify-center lg:bg-surface lg:px-14 lg:py-14">
          <div
            className={cn("brand-sheet lg:hidden", sheetMotion)}
            onAnimationEnd={handleSheetAnimationEnd}
            aria-hidden
          />

          {/* Pinned to the panel corner on the web layout, in flow on a phone */}
          <div
            className={cn(
              "relative z-10 flex h-10 shrink-0 items-center justify-end px-6",
              "lg:absolute lg:top-10 lg:right-14 lg:h-auto lg:px-0",
              chromeMotion,
            )}
          >
            {!isLast && (
              <button
                type="button"
                onPointerDown={(event) => event.stopPropagation()}
                onClick={(event) => {
                  event.stopPropagation();
                  finish();
                }}
                className="rounded-full px-3 py-1 text-sm font-bold text-ink transition-colors hover:text-brand-600"
              >
                Skip
              </button>
            )}
          </div>

          <div className="relative z-10 flex min-h-0 flex-1 flex-col lg:mx-auto lg:w-full lg:max-w-xl lg:flex-none">
            {/* A grid rather than a plain flex child: the sheet is mostly empty
                around the artwork, and only a grid area gives the visual a
                definite height to centre itself in. */}
            <div className="grid min-h-0 flex-1 place-items-center px-4 lg:max-h-105 lg:flex-none lg:px-0">
              {needsGenre ? (
                <TopicPicker
                  key={slide.id}
                  selected={topics}
                  onToggle={toggleTopic}
                  className={cn("h-full w-full lg:max-h-105", chromeMotion)}
                />
              ) : (
                <div
                  key={slide.id}
                  className={cn("h-full w-full lg:h-80", iconMotion)}
                >
                  <OnboardingVisual visual={slide.visual} />
                </div>
              )}
            </div>

            {/* Web keeps the copy and CTA inside the panel */}
            <div
              key={`${slide.id}-panel`}
              className={cn("hidden text-center lg:block", chromeMotion)}
            >
              <h1 className="text-[36px] leading-tight font-bold tracking-tight text-ink">
                {slide.title}
              </h1>
              <p className="mx-auto mt-2 max-w-lg text-[16px] leading-7 text-ink-soft">
                {slide.body}
              </p>
              <div className="mx-auto w-full max-w-xs pt-8">{cta}</div>
            </div>
          </div>
        </div>

        {/* ---------- Gradient footer (mobile only) ---------- */}
        <div className="relative z-10 shrink-0 px-7 pt-3 pb-9 lg:hidden">
          {/* Duotone headline. Both copies share one grid cell, so the block is
              sized by the taller of the two and neither can shift the other. */}
          <div key={`${slide.id}-copy`} className="grid text-center">
            <div className={cn("col-start-1 row-start-1", leadMotion)}>
              <h1 className="text-[30px] leading-tight font-bold tracking-tight text-white">
                {slide.title}
              </h1>
              <p className="mx-auto mt-2 max-w-76 text-[15px] leading-6 text-white/80">
                {slide.body}
              </p>
            </div>

            <div className={cn("col-start-1 row-start-1", inkMotion)} aria-hidden>
              <p className="text-[30px] leading-tight font-bold tracking-tight text-ink">
                {slide.title}
              </p>
              <p className="mx-auto mt-2 max-w-76 text-[15px] leading-6 text-ink-soft">
                {slide.body}
              </p>
            </div>
          </div>

          <div key={`${slide.id}-actions`} className={cn("mt-7", footerMotion)}>
            {cta}
            <div className="mt-7">
              <Dots count={onboardingSlides.length} active={index} onSelect={goTo} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
