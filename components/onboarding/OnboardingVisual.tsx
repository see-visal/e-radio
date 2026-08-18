"use client";

import { Play } from "lucide-react";

import { programs } from "@/data/programs";
import { cn } from "@/lib/utils";
import { Artwork } from "@/components/ui/Artwork";
import { AppIcon } from "@/components/ui/Logo";
import { Waveform } from "@/components/ui/Equalizer";
import type { OnboardingSlide } from "@/config/app";

const orbiting = programs.slice(0, 3);

/** The artwork half of each onboarding slide. */
export function OnboardingVisual({ visual }: { visual: OnboardingSlide["visual"] }) {
  if (visual === "waves") {
    return (
      <Frame>
        {/* Radio waves: the three rings expand out of the mark in turn, spread
            evenly across the 2.6s halo loop so one is always mid-flight. */}
        {[0, 1, 2].map((ring) => (
          <span
            key={ring}
            className="pointer-events-none absolute inset-0 m-auto h-32 w-32 rounded-full border border-brand-200 animate-halo"
            style={{ animationDelay: `${ring * 870}ms` }}
            aria-hidden
          />
        ))}

        <AppIcon animated className="relative h-28 w-28" />

        {/* Nearby programs circling the mark */}
        {orbiting.map((program, index) => (
          <span
            key={program.id}
            className="absolute"
            style={{ transform: `rotate(${index * 120}deg) translateY(-104px) rotate(${-index * 120}deg)` }}
          >
            {/* The drift needs its own element — the ring placement above
                already owns this item's `transform`. */}
            <span
              className="block animate-float"
              style={{ animationDelay: `${index * 1200}ms` }}
            >
              <Artwork
                gradient={program.cover}
                pattern={program.pattern}
                seed={program.id}
                rounded="rounded-2xl"
                className="h-12 w-12 shadow-card"
              />
            </span>
          </span>
        ))}

        <Waveform
          className="absolute bottom-0 h-12 w-56 text-brand-300 opacity-70"
        />
      </Frame>
    );
  }

  if (visual === "tap") {
    return (
      <Frame>
        <span
          className="pointer-events-none absolute inset-0 m-auto h-32 w-32 rounded-full bg-brand-200/60"
          aria-hidden
        />
        <AppIcon className="relative h-28 w-28" />

        <span
          className="absolute -right-1 bottom-6 grid h-14 w-14 place-items-center rounded-full bg-card shadow-float"
          aria-hidden
        >
          <span className="grid h-11 w-11 place-items-center rounded-full bg-brand-gradient text-white">
            <Play className="h-5 w-5 translate-x-px fill-current" />
          </span>
        </span>
      </Frame>
    );
  }

  return (
    <Frame>
      <span
        className="pointer-events-none absolute inset-0 m-auto h-36 w-36 rounded-full bg-brand-100 blur-2xl animate-breathe"
        aria-hidden
      />
      <AppIcon animated className="onboarding-app-icon--active relative h-32 w-32" />
    </Frame>
  );
}

function Frame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("relative grid h-full w-full place-items-center", className)}>
      {children}
    </div>
  );
}
