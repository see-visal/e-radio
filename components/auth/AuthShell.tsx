"use client";

import Link from "next/link";
import type { ReactNode } from "react";

import { appConfig } from "@/config/app";
import { cn } from "@/lib/utils";
import { Waveform } from "@/components/ui/Equalizer";
import { AppIcon, LogoMark } from "@/components/ui/Logo";

/**
 * Frame shared by the three sign-in screens.
 *
 * Phone: app icon over a light background with the form beneath.
 * Web (`lg`+): brand panel on the left, form on the right — the same split the
 * onboarding flow uses, so the transition between them feels continuous.
 */
export function AuthShell({
  title,
  subtitle,
  children,
  footer,
  showIcon = true,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer?: ReactNode;
  showIcon?: boolean;
}) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-surface lg:grid lg:grid-cols-2">
      {/* ---------- Brand panel (web only) ---------- */}
      <aside className="relative hidden flex-col justify-between overflow-hidden bg-brand-gradient p-14 text-white lg:flex">
        <span
          className="pointer-events-none absolute -top-24 -left-16 h-80 w-80 rounded-full bg-white/15 blur-3xl animate-drift"
          aria-hidden
        />

        <div className="relative flex items-center gap-3">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25">
            <LogoMark animated className="w-[58%] text-white" />
          </span>
          <span className="text-[15px] font-semibold tracking-[0.3em] uppercase">
            {appConfig.wordmark}
          </span>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-[42px] leading-[1.08] font-bold tracking-tight">
            Your stations, waiting where you left them.
          </h2>
          <p className="mt-4 text-[16px] leading-7 text-white/75">
            {appConfig.tagline}
          </p>
          <Waveform active className="mt-10 h-14 w-72 text-white/35" />
        </div>

        <p className="relative text-[12.5px] text-white/60">
          © {new Date().getFullYear()} {appConfig.name}
        </p>
      </aside>

      {/* ---------- Form ---------- */}
      <div className="flex flex-1 flex-col">
        <div className="flex flex-1 flex-col items-center justify-center px-7 py-10 lg:px-14">
          <div className="w-full max-w-sm">
            {showIcon && (
              <AppIcon className="mx-auto mb-8 h-20 w-20 animate-pop-in lg:hidden" animated />
            )}

            <h1 className="animate-fade-up text-center text-[30px] leading-tight font-bold tracking-tight text-ink lg:text-left lg:text-[34px]">
              {title}
            </h1>
            <p
              className="mt-1.5 animate-fade-up text-center text-[14.5px] text-ink-soft lg:text-left"
              style={{ animationDelay: "80ms" }}
            >
              {subtitle}
            </p>

            <div className="mt-8">{children}</div>
          </div>
        </div>

        {footer}
      </div>
    </div>
  );
}

/** The legal strip at the bottom of the welcome and login screens. */
export function TermsFooter({ boxed = false }: { boxed?: boolean }) {
  return (
    <div
      className={cn(
        "px-7 py-6 text-[13.5px] leading-6 text-ink-soft lg:px-14",
        boxed ? "bg-line/50" : "border-t border-line",
      )}
    >
      <p className="mx-auto max-w-sm lg:mx-0">
        By continuing, you agree to our{" "}
        <Link href="/settings/privacy" className="font-medium text-ink underline">
          Terms
        </Link>{" "}
        and{" "}
        <Link href="/settings/privacy" className="font-medium text-ink underline">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}

/** "Don't have an account? Sign up" */
export function AuthSwitch({
  prompt,
  actionLabel,
  href,
}: {
  prompt: string;
  actionLabel: string;
  href: string;
}) {
  return (
    <p className="mt-6 text-center text-[14px] text-ink-soft lg:text-left">
      {prompt}{" "}
      <Link href={href} className="font-semibold text-ink underline">
        {actionLabel}
      </Link>
    </p>
  );
}
