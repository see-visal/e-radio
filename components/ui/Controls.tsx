"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Pill filter row — Saved categories, Ambient moods, Library tabs. */
export function ChipRow<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  return (
    <div className={cn("no-scrollbar flex gap-2 overflow-x-auto", className)}>
      {options.map((option, index) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={active}
            style={{ animationDelay: `${index * 45}ms` }}
            className={cn(
              "shrink-0 animate-fade-up rounded-full px-4 py-2 text-[13px] font-semibold whitespace-nowrap",
              "transition-all duration-300 ease-spring active:scale-95",
              active
                ? "bg-brand-gradient-r text-white shadow-float"
                : "bg-card text-ink-soft ring-1 ring-line hover:-translate-y-0.5 hover:text-ink",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

/** Sliding segmented control — Library/Saved sections and player panels. */
export function SegmentedTabs<T extends string>({
  options,
  value,
  onChange,
  className,
}: {
  options: { id: T; label: string; icon?: ReactNode }[];
  value: T;
  onChange: (id: T) => void;
  className?: string;
}) {
  const index = Math.max(
    0,
    options.findIndex((option) => option.id === value),
  );

  return (
    <div
      className={cn(
        "relative flex rounded-2xl bg-card p-1 ring-1 ring-line",
        className,
      )}
    >
      <span
        className="absolute top-1 bottom-1 left-1 rounded-xl bg-brand-gradient-r shadow-float transition-transform duration-500 ease-spring"
        style={{
          width: `calc((100% - 0.5rem) / ${options.length})`,
          transform: `translateX(${index * 100}%)`,
        }}
        aria-hidden
      />
      {options.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={active}
            className={cn(
              "relative z-10 flex flex-1 items-center justify-center gap-1.5 rounded-xl py-2.5 text-[13px] font-semibold transition-colors duration-300",
              active ? "text-white" : "text-ink-faint hover:text-ink-soft",
            )}
          >
            {option.icon}
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "relative h-6 w-11 shrink-0 rounded-full transition-colors duration-400 ease-out-expo",
        checked ? "bg-brand-gradient-r" : "bg-line",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-400 ease-spring",
          checked && "translate-x-5",
        )}
      />
    </button>
  );
}

/** Circular icon button used in headers and player chrome. */
export function IconButton({
  children,
  label,
  onClick,
  href,
  tone = "surface",
  className,
}: {
  children: ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
  tone?: "surface" | "glass" | "ghost";
  className?: string;
}) {
  const classes = cn(
    "grid h-10 w-10 shrink-0 place-items-center rounded-full transition-transform duration-300 active:scale-90",
    tone === "surface" && "bg-card text-ink-soft ring-1 ring-line hover:text-ink",
    tone === "glass" && "glass text-white ring-1 ring-white/25",
    tone === "ghost" && "text-ink-soft hover:bg-surface hover:text-ink",
    className,
  );

  if (href) {
    return (
      <a href={href} aria-label={label} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" aria-label={label} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
