"use client";

import Image from "next/image";
import Link from "next/link";
import { createPortal } from "react-dom";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import {
  Bell,
  ChevronRight,
  Download,
  Globe2,
  HelpCircle,
  LogOut,
  Moon,
  Settings,
  X,
} from "lucide-react";

import { useApp } from "@/components/providers/AppProvider";
import { Switch } from "@/components/ui/Controls";
import { cn } from "@/lib/utils";
import profilePhoto from "@/public/images/profile-photo.png";

export function ProfilePopover({
  className,
  variant = "avatar",
}: {
  className?: string;
  variant?: "avatar" | "card";
}) {
  const { user } = useApp();
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <div className={cn("relative", className)}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open account menu"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        className={cn(
          variant === "avatar"
            ? "relative block h-10 w-10 overflow-hidden rounded-full bg-brand-gradient shadow-float transition-transform duration-300 hover:scale-105 active:scale-95"
            : "flex w-full items-center gap-3 rounded-2xl bg-surface p-3 text-left transition-colors hover:bg-brand-50 active:scale-[0.99]",
        )}
      >
        <span
          className={cn(
            "shrink-0 overflow-hidden bg-brand-gradient",
            variant === "avatar"
              ? "absolute inset-0 rounded-full"
              : "relative h-10 w-10 rounded-xl",
          )}
        >
          <Image
            src={profilePhoto}
            alt={`${user.name} profile picture`}
            fill
            sizes="40px"
            className="object-cover"
            loading="eager"
            fetchPriority="high"
            placeholder="blur"
          />
        </span>

        {variant === "card" && (
          <>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[13px] font-semibold text-ink">
                {user.name}
              </span>
              <span className="block text-[11px] text-ink-faint">
                {user.likes} likes · {user.following} following
              </span>
            </span>
            <ChevronRight className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
          </>
        )}
      </button>

      {open && <AccountDrawer id={panelId} onClose={() => setOpen(false)} />}
    </div>
  );
}

function AccountDrawer({ id, onClose }: { id: string; onClose: () => void }) {
  const { user, t, theme, toggleTheme, signOut, showToast } = useApp();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[80] flex justify-end" role="presentation">
      <button
        type="button"
        aria-label="Close account menu"
        onClick={onClose}
        className="absolute inset-0 animate-fade-in bg-black/35 backdrop-blur-[2px]"
      />

      <aside
        id={id}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        className="relative flex h-dvh w-full max-w-[390px] animate-slide-left flex-col overflow-hidden bg-surface shadow-[-24px_0_64px_-28px_rgba(8,10,30,0.55)]"
      >
        <header className="flex items-center justify-between px-5 pt-5 pb-3">
          <h2 id={`${id}-title`} className="text-[24px] font-bold tracking-tight text-ink">
            Account
          </h2>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close account menu"
            className="grid h-10 w-10 place-items-center rounded-full bg-card text-ink shadow-sm ring-1 ring-line transition-transform active:scale-90"
          >
            <X className="h-5 w-5" aria-hidden />
          </button>
        </header>

        <div className="no-scrollbar flex-1 overflow-y-auto px-4 pb-8">
          <Link
            href="/profile"
            onClick={onClose}
            className="mt-1 block rounded-2xl bg-card p-2 shadow-[0_8px_24px_-16px_rgba(8,10,30,0.4)] ring-1 ring-line transition-transform hover:-translate-y-0.5"
          >
            <span className="flex items-center gap-3 rounded-xl p-2">
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-brand-gradient ring-2 ring-brand-100">
                <Image
                  src={profilePhoto}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                  placeholder="blur"
                  aria-hidden
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[16px] font-bold text-ink">
                  {user.name}
                </span>
                <span className="block truncate text-[13px] text-ink-faint">
                  @{user.handle}
                </span>
              </span>
              <ChevronRight className="h-5 w-5 shrink-0 text-ink-faint" aria-hidden />
            </span>
            <span className="block border-t border-line px-2 pt-2 pb-1 text-[13px] font-semibold text-brand-600">
              View your profile
            </span>
          </Link>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <AccountStat value={user.likes} label={t("likes")} />
            <AccountStat value={user.following} label={t("following")} />
          </div>

          <div className="mt-4 overflow-hidden rounded-2xl bg-card p-1.5 ring-1 ring-line">
            <DrawerLink href="/settings/notifications" onClick={onClose} icon={<Settings />}>
              {t("settings")}
            </DrawerLink>
            <DrawerLink href="/notifications" onClick={onClose} icon={<Bell />}>
              {t("notifications")}
            </DrawerLink>
            <DrawerLink href="/settings/downloads" onClick={onClose} icon={<Download />}>
              {t("downloads")}
            </DrawerLink>
            <DrawerLink href="/settings/language" onClick={onClose} icon={<Globe2 />}>
              {t("language")}
            </DrawerLink>
          </div>

          <div className="mt-3 overflow-hidden rounded-2xl bg-card p-1.5 ring-1 ring-line">
            <div className="flex min-h-14 items-center gap-3 rounded-xl px-2.5 py-2">
              <DrawerIcon><Moon /></DrawerIcon>
              <span className="min-w-0 flex-1">
                <span className="block text-[14px] font-semibold text-ink">{t("darkMode")}</span>
                <span className="block text-[11.5px] text-ink-faint">
                  Adjust E-Radio for your eyes
                </span>
              </span>
              <Switch checked={theme === "dark"} onChange={toggleTheme} label={t("darkMode")} />
            </div>
            <DrawerLink href="/settings/privacy" onClick={onClose} icon={<HelpCircle />}>
              Help &amp; {t("privacyPolicy")}
            </DrawerLink>
          </div>

          <button
            type="button"
            onClick={() => {
              signOut();
              onClose();
              showToast("Signed out");
            }}
            className="mt-3 flex min-h-14 w-full items-center gap-3 rounded-2xl bg-card p-2.5 text-left ring-1 ring-line transition-colors hover:bg-red-500/5"
          >
            <DrawerIcon className="bg-red-500/10 text-red-500"><LogOut /></DrawerIcon>
            <span className="flex-1 text-[14px] font-semibold text-red-500">{t("signOut")}</span>
          </button>

          <p className="px-2 pt-5 text-[11px] leading-5 text-ink-faint">
            Privacy · Terms · Help · E-Radio © 2026
          </p>
        </div>
      </aside>
    </div>,
    document.body,
  );
}

function DrawerLink({
  href,
  onClick,
  icon,
  children,
}: {
  href: string;
  onClick: () => void;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="group flex min-h-14 items-center gap-3 rounded-xl px-2.5 py-2 transition-colors hover:bg-surface"
    >
      <DrawerIcon>{icon}</DrawerIcon>
      <span className="min-w-0 flex-1 text-[14px] font-semibold text-ink">{children}</span>
      <ChevronRight className="h-5 w-5 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5" aria-hidden />
    </Link>
  );
}

function DrawerIcon({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-ink-soft [&_svg]:h-5 [&_svg]:w-5",
        className,
      )}
    >
      {children}
    </span>
  );
}

function AccountStat({ value, label }: { value: number; label: string }) {
  return (
    <div className="rounded-2xl bg-card px-4 py-3 ring-1 ring-line">
      <p className="text-[18px] font-bold text-ink">{value.toLocaleString()}</p>
      <p className="text-[12px] text-ink-faint">{label}</p>
    </div>
  );
}
