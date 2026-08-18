"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Bell, Search, Settings } from "lucide-react";

import { appConfig, navItems } from "@/config/app";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Artwork } from "@/components/ui/Artwork";
import { Equalizer } from "@/components/ui/Equalizer";
import { NavIcon } from "@/components/ui/Icon";
import { LogoMark } from "@/components/ui/Logo";

/** Desktop-only left rail. Below `lg` the TabBar takes over. */
export function Sidebar() {
  const pathname = usePathname();
  const { user, t } = useApp();
  const { recents, current, isPlaying } = usePlayer();

  const secondary = [
    { id: "search", href: "/search", label: t("search"), icon: Search },
    { id: "notifications", href: "/notifications", label: t("notifications"), icon: Bell },
    { id: "profile", href: "/profile", label: t("settings"), icon: Settings },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-66 flex-col border-r border-line bg-card lg:flex">
      <Link
        href="/discover"
        className="flex items-center gap-3 px-6 py-6 transition-opacity hover:opacity-80"
      >
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-brand-gradient shadow-float">
          <LogoMark animated={isPlaying} className="w-[58%] text-white" />
        </span>
        <span className="text-[15px] font-bold tracking-[0.16em] text-ink uppercase">
          {appConfig.name}
        </span>
      </Link>

      <nav className="flex flex-col gap-1 px-4">
        {navItems.map((item, index) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={active ? "page" : undefined}
              style={{ animationDelay: `${index * 55}ms` }}
              className={cn(
                "group flex animate-slide-right items-center gap-3 rounded-2xl px-3.5 py-3 text-[14px] font-semibold",
                "transition-all duration-400 ease-out-expo",
                active
                  ? "bg-brand-gradient-r text-white shadow-float"
                  : "text-ink-soft hover:bg-surface hover:text-ink",
              )}
            >
              <NavIcon
                name={item.icon}
                active={active}
                className={cn(
                  "h-[19px] w-[19px] transition-transform duration-400 ease-spring",
                  active ? "scale-110" : "group-hover:scale-110",
                )}
              />
              {t(item.labelKey)}
            </Link>
          );
        })}
      </nav>

      <div className="mt-5 flex flex-col gap-1 px-4">
        {secondary.map((item) => {
          const active = pathname.startsWith(item.href);
          const Icon = item.icon;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-[13.5px] font-medium transition-colors duration-300",
                active ? "bg-surface text-ink" : "text-ink-faint hover:bg-surface hover:text-ink-soft",
              )}
            >
              <Icon className="h-[18px] w-[18px]" aria-hidden />
              {item.label}
            </Link>
          );
        })}
      </div>

      {/* Recently played — the rail has room for it, the phone layout does not */}
      <div className="mt-7 min-h-0 flex-1 px-4">
        <p className="px-2 text-[11px] font-semibold tracking-[0.14em] text-ink-faint uppercase">
          {t("jumpBackIn")}
        </p>

        <div className="no-scrollbar mt-2 flex max-h-full flex-col gap-1 overflow-y-auto pb-4">
          {recents.slice(0, 5).map((item, index) => {
            const isCurrent = current?.id === item.id;
            return (
              <Link
                key={item.id}
                href={`/play/${item.id}`}
                style={{ animationDelay: `${index * 55}ms` }}
                className={cn(
                  "flex animate-fade-up items-center gap-2.5 rounded-xl p-2 transition-colors duration-300",
                  isCurrent ? "bg-brand-50" : "hover:bg-surface",
                )}
              >
                <Artwork
                  gradient={item.cover}
                  pattern={item.pattern}
                  seed={item.id}
                  rounded="rounded-lg"
                  className="h-9 w-9"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate text-[12.5px] font-semibold text-ink">
                      {item.title}
                    </span>
                    {isCurrent && isPlaying && (
                      <Equalizer bars={3} className="h-2.5 shrink-0 text-brand-600" />
                    )}
                  </span>
                  <span className="block truncate text-[11px] text-ink-faint">
                    {item.subtitle}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <Link
        href="/profile"
        className="m-4 flex items-center gap-3 rounded-2xl bg-surface p-3 transition-colors hover:bg-brand-50"
      >
        <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-xl bg-brand-gradient">
          <Image
            src="/images/profile.png"
            alt={`${user.name} profile picture`}
            fill
            sizes="40px"
            className="object-cover"
          />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[13px] font-semibold text-ink">
            {user.name}
          </span>
          <span className="block text-[11px] text-ink-faint">
            {user.likes} {t("likes")} · {user.following} {t("following")}
          </span>
        </span>
      </Link>
    </aside>
  );
}
