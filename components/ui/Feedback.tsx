"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";

/**
 * Gradient pill toast, bottom of the screen. Sits above the mobile dock and
 * the desktop player bar.
 */
export function ToastHost() {
  const { toast, dismissToast } = useApp();
  if (!toast) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-32 z-[70] flex justify-center px-5 lg:bottom-28">
      <div
        key={toast.id}
        role="status"
        className={cn(
          "pointer-events-auto flex w-full max-w-sm animate-slide-up items-center gap-3 rounded-full bg-brand-gradient-r px-6 py-3.5",
          "text-[14.5px] font-semibold text-white shadow-float",
        )}
      >
        <span className="min-w-0 flex-1 text-center">{toast.message}</span>
        {toast.actionLabel && (
          <button
            type="button"
            onClick={() => {
              toast.onAction?.();
              dismissToast();
            }}
            className="shrink-0 rounded-full px-2 py-0.5 text-[14px] font-bold underline-offset-2 hover:underline"
          >
            {toast.actionLabel}
          </button>
        )}
      </div>
    </div>
  );
}

/** Illustrated empty state — bell, box, bookmark and friends. */
export function EmptyState({
  art,
  title,
  body,
  action,
  className,
}: {
  art: ReactNode;
  title: string;
  body?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex animate-fade-up flex-col items-center px-6 py-16 text-center",
        className,
      )}
    >
      <div className="animate-float text-ink-faint/70">{art}</div>
      <p className="mt-7 text-[22px] font-bold text-ink">{title}</p>
      {body && (
        <p className="mx-auto mt-1.5 max-w-xs text-[14px] text-ink-faint">{body}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ *
 * Line-art illustrations for the empty states
 * ------------------------------------------------------------------ */

export function BellArt() {
  return (
    <svg viewBox="0 0 200 140" className="h-32 w-auto" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M100 34c-16 0-28 12-28 28 0 22-8 30-12 34h80c-4-4-12-12-12-34 0-16-12-28-28-28Z" />
        <path d="M100 34V24" />
        <path d="M88 104a12 12 0 0 0 24 0" />
        <path d="M46 62c-4 6-6 13-6 20M154 62c4 6 6 13 6 20" opacity=".5" />
        <path d="M30 56c-6 9-9 20-9 32M170 56c6 9 9 20 9 32" opacity=".28" />
      </g>
      <circle cx="62" cy="30" r="15" fill="currentColor" fillOpacity=".18" />
      <text
        x="62"
        y="36"
        textAnchor="middle"
        className="fill-current text-[16px] font-bold"
      >
        0
      </text>
    </svg>
  );
}

export function BoxArt() {
  return (
    <svg viewBox="0 0 200 150" className="h-32 w-auto" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M56 66h88v56a8 8 0 0 1-8 8H64a8 8 0 0 1-8-8V66Z" />
        <path d="M48 52h104v14H48z" />
        <path d="M100 88v22M100 110l-9-9M100 110l9-9" />
        <path d="M74 44c0-8 5-14 12-14M126 44c0-8-5-14-12-14" opacity=".5" />
      </g>
      <circle cx="70" cy="32" r="6" fill="currentColor" fillOpacity=".3" />
      <circle cx="132" cy="26" r="4" fill="currentColor" fillOpacity=".22" />
    </svg>
  );
}

export function BookmarkArt() {
  return (
    <svg viewBox="0 0 200 150" className="h-32 w-auto" fill="none" aria-hidden>
      <ellipse cx="100" cy="82" rx="72" ry="52" fill="currentColor" fillOpacity=".12" />
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M78 44h44v72l-22-16-22 16V44Z" />
        <path d="M56 62c-6 6-9 14-9 22" opacity=".5" />
        <path d="M144 62c6 6 9 14 9 22" opacity=".5" />
      </g>
      <circle cx="146" cy="46" r="13" fill="currentColor" fillOpacity=".2" />
      <text
        x="146"
        y="52"
        textAnchor="middle"
        className="fill-current text-[14px] font-bold"
      >
        0
      </text>
    </svg>
  );
}

export function SparkArt() {
  return (
    <svg viewBox="0 0 220 130" className="h-28 w-auto" fill="none" aria-hidden>
      <rect x="24" y="34" width="150" height="42" rx="12" fill="currentColor" fillOpacity=".14" />
      <circle cx="48" cy="55" r="11" fill="currentColor" fillOpacity=".28" />
      <rect x="68" y="48" width="86" height="6" rx="3" fill="currentColor" fillOpacity=".28" />
      <rect x="68" y="60" width="52" height="6" rx="3" fill="currentColor" fillOpacity=".2" />
      <rect x="38" y="84" width="122" height="30" rx="12" fill="currentColor" fillOpacity=".08" />
      <path
        d="M186 40l4 11 11 4-11 4-4 11-4-11-11-4 11-4 4-11Z"
        fill="currentColor"
        fillOpacity=".45"
      />
    </svg>
  );
}

export function SearchArt() {
  return (
    <svg viewBox="0 0 160 130" className="h-28 w-auto" fill="none" aria-hidden>
      <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <circle cx="70" cy="58" r="30" />
        <path d="M92 80l22 22" />
        <path d="M56 58h28M56 68h18" opacity=".5" />
      </g>
    </svg>
  );
}
