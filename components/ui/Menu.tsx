"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { MoreHorizontal, MoreVertical } from "lucide-react";

import { cn } from "@/lib/utils";

export interface MenuItem {
  id: string;
  label: string;
  icon?: ReactNode;
  onSelect?: () => void;
  danger?: boolean;
}

/**
 * The "⋮" affordance used on every list row. Opens a small popup anchored to
 * the trigger, closes on outside click, Escape or selection.
 */
export function MoreMenu({
  items,
  align = "right",
  variant = "vertical",
  label = "More options",
  className,
  buttonClassName,
}: {
  items: MenuItem[];
  align?: "left" | "right";
  variant?: "vertical" | "horizontal";
  label?: string;
  className?: string;
  buttonClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const Icon = variant === "vertical" ? MoreVertical : MoreHorizontal;

  return (
    <div ref={rootRef} className={cn("relative shrink-0", className)}>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen((v) => !v);
        }}
        className={cn(
          "grid h-8 w-8 place-items-center rounded-full text-ink-faint transition-colors duration-200 hover:bg-surface hover:text-ink",
          open && "bg-surface text-ink",
          buttonClassName,
        )}
      >
        <Icon className="h-[18px] w-[18px]" aria-hidden />
      </button>

      {open && (
        <div
          id={menuId}
          role="menu"
          className={cn(
            "absolute top-9 z-50 min-w-[15rem] animate-pop-in overflow-hidden rounded-2xl bg-elevated p-1.5",
            "shadow-[0_24px_50px_-16px_rgba(10,12,30,0.4)] ring-1 ring-line",
            align === "right" ? "right-0 origin-top-right" : "left-0 origin-top-left",
          )}
        >
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              role="menuitem"
              onClick={(event) => {
                event.preventDefault();
                event.stopPropagation();
                setOpen(false);
                item.onSelect?.();
              }}
              className={cn(
                "flex w-full items-center gap-2.5 rounded-xl px-3 py-2.5 text-left text-[13.5px] transition-colors duration-200",
                item.danger
                  ? "text-red-500 hover:bg-red-500/10"
                  : "text-ink hover:bg-surface",
              )}
            >
              {item.icon && (
                <span className="grid h-4 w-4 shrink-0 place-items-center">
                  {item.icon}
                </span>
              )}
              <span className="min-w-0 flex-1 truncate">{item.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
