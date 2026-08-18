"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Bottom sheet on a phone, centred dialog from `sm` up. Used for the program
 * actions, the share tray and the comments panel.
 */
export function Sheet({
  open,
  onClose,
  title,
  titleAdornment,
  children,
  className,
  showClose = false,
}: {
  open: boolean;
  onClose: () => void;
  title?: string;
  titleAdornment?: ReactNode;
  children: ReactNode;
  className?: string;
  showClose?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center">
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-black/45 backdrop-blur-[2px]"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cn(
          "relative w-full animate-slide-up rounded-t-[28px] bg-card p-5 shadow-[0_-20px_60px_-20px_rgba(6,8,25,0.6)]",
          "sm:max-w-lg sm:animate-pop-in sm:rounded-[28px]",
          className,
        )}
      >
        {/* Grab handle, phone only */}
        <span
          className="mx-auto mb-4 block h-1 w-10 rounded-full bg-line sm:hidden"
          aria-hidden
        />

        {(title || showClose) && (
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="flex items-center gap-2 text-[18px] font-bold text-ink">
              {title}
              {titleAdornment}
            </h2>
            {showClose && (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="grid h-8 w-8 place-items-center rounded-full text-ink-faint transition-colors hover:bg-surface hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden />
              </button>
            )}
          </div>
        )}

        {children}
      </div>
    </div>
  );
}

/** Full-width row used inside the action sheets. */
export function SheetAction({
  icon,
  label,
  onClick,
  danger = false,
}: {
  icon: ReactNode;
  label: string;
  onClick?: () => void;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full items-center gap-3 border-b border-line/70 py-4 text-left text-[15px] font-medium last:border-b-0",
        "transition-colors duration-200",
        danger ? "text-red-500 hover:text-red-600" : "text-ink hover:text-brand-600",
      )}
    >
      <span className="grid h-5 w-5 shrink-0 place-items-center text-ink-faint">
        {icon}
      </span>
      {label}
    </button>
  );
}
