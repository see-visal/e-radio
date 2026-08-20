"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LogOut, Settings, UserRound } from "lucide-react";

import { useApp } from "@/components/providers/AppProvider";
import { cn } from "@/lib/utils";

export function ProfilePopover({ className }: { className?: string }) {
  const { user, signOut, showToast } = useApp();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const closeOnOutsideClick = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    return () => document.removeEventListener("pointerdown", closeOnOutsideClick);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Open profile menu"
        aria-expanded={open}
        className="relative block h-10 w-10 overflow-hidden rounded-full bg-brand-gradient shadow-float transition-transform duration-300 hover:scale-105 active:scale-95"
      >
        <Image
          src="/images/profile.png"
          alt={`${user.name} profile picture`}
          fill
          sizes="40px"
          className="object-cover"
        />
      </button>

      {open && (
        <div
          role="menu"
          className="absolute top-[calc(100%+0.75rem)] left-0 z-50 max-h-[calc(100dvh-5rem)] w-[min(16rem,calc(100vw-2.5rem))] overflow-y-auto animate-pop-in rounded-2xl bg-card p-2 shadow-float ring-1 ring-line sm:right-0 sm:left-auto"
        >
          <div className="flex items-center gap-3 rounded-xl bg-surface p-3">
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-brand-gradient">
              <Image
                src="/images/profile.png"
                alt=""
                fill
                sizes="40px"
                className="object-cover"
                aria-hidden
              />
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[13.5px] font-bold text-ink">
                {user.name}
              </span>
              <span className="block truncate text-[11.5px] text-ink-faint">
                {user.email}
              </span>
            </span>
          </div>

          <div className="mt-2 grid gap-1">
            <MenuLink href="/profile" onClick={close}>
              <UserRound className="h-4 w-4" aria-hidden />
              View profile
            </MenuLink>
            <MenuLink href="/settings/notifications" onClick={close}>
              <Settings className="h-4 w-4" aria-hidden />
              Settings
            </MenuLink>
            <button
              type="button"
              onClick={() => {
                signOut();
                close();
                showToast("Signed out");
              }}
              className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] font-medium text-red-500 transition-colors hover:bg-red-500/10"
            >
              <LogOut className="h-4 w-4" aria-hidden />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function MenuLink({
  href,
  onClick,
  children,
}: {
  href: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      role="menuitem"
      className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-[13px] font-medium text-ink-soft transition-colors hover:bg-surface hover:text-ink"
    >
      {children}
    </Link>
  );
}
