"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { Bell, ChevronLeft, ChevronRight, Search } from "lucide-react";

import { navItems, type TranslationKey } from "@/config/app";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";

/** Titles for routes that are not one of the four tabs. */
const routeTitles: { prefix: string; key?: TranslationKey; fallback?: string }[] = [
  { prefix: "/play", fallback: "Now Playing" },
  { prefix: "/program", fallback: "Program" },
  { prefix: "/artist", fallback: "Artist" },
  { prefix: "/episode", fallback: "Episode" },
  { prefix: "/notifications", key: "notifications" },
  { prefix: "/settings/notifications", key: "notifications" },
  { prefix: "/settings/downloads", key: "downloads" },
  { prefix: "/settings/privacy", key: "privacyPolicy" },
  { prefix: "/settings/language", key: "language" },
  { prefix: "/profile", key: "profile" },
  { prefix: "/search", key: "search" },
];

/** Desktop-only header: history controls, page title, search, account. */
export function TopBar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, t } = useApp();

  const tab = navItems.find((item) => pathname.startsWith(item.href));
  const match = [...routeTitles]
    .sort((a, b) => b.prefix.length - a.prefix.length)
    .find((entry) => pathname.startsWith(entry.prefix));

  const title = tab
    ? t(tab.labelKey)
    : match
      ? (match.key ? t(match.key) : (match.fallback ?? "E-Radio"))
      : "E-Radio";

  return (
    <header className="sticky top-0 z-30 hidden h-20 items-center gap-4 border-b border-line bg-surface/85 px-8 backdrop-blur-xl lg:flex">
      <div className="flex items-center gap-1.5">
        <NavButton label="Go back" onClick={() => router.back()}>
          <ChevronLeft className="h-4 w-4" aria-hidden />
        </NavButton>
        <NavButton label="Go forward" onClick={() => router.forward()}>
          <ChevronRight className="h-4 w-4" aria-hidden />
        </NavButton>
      </div>

      <h1 className="min-w-0 flex-1 truncate text-[19px] font-bold tracking-tight text-ink">
        {title}
      </h1>

      <Link
        href="/search"
        className="flex items-center gap-2 rounded-full bg-card px-4 py-2.5 text-[13px] text-ink-faint ring-1 ring-line transition-all duration-400 ease-out-expo hover:-translate-y-0.5 hover:text-ink-soft hover:ring-brand-200"
      >
        <Search className="h-4 w-4 text-brand-600" aria-hidden />
        {t("searchPlaceholder")}
      </Link>

      <Link
        href="/notifications"
        aria-label={t("notifications")}
        className="relative grid h-10 w-10 place-items-center rounded-full bg-card text-ink-soft ring-1 ring-line transition-transform duration-300 hover:text-ink active:scale-90"
      >
        <Bell className="h-4.5 w-4.5" aria-hidden />
        <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 animate-blink" />
      </Link>

      <Link
        href="/profile"
        aria-label={t("profile")}
        className="relative h-10 w-10 overflow-hidden rounded-full bg-brand-gradient shadow-float transition-transform duration-300 hover:scale-105"
      >
        <Image
          src="/images/profile.png"
          alt={`${user.name} profile picture`}
          fill
          sizes="40px"
          className="object-cover"
        />
      </Link>
    </header>
  );
}

function NavButton({
  label,
  onClick,
  children,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className={cn(
        "grid h-9 w-9 place-items-center rounded-full bg-card text-ink-soft ring-1 ring-line",
        "transition-transform duration-300 hover:text-ink active:scale-90",
      )}
    >
      {children}
    </button>
  );
}
