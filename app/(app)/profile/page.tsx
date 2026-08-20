"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Camera,
  ChevronRight,
  Flame,
  LogOut,
  RotateCcw,
  Star,
} from "lucide-react";

import { appearanceRows, settingsRows } from "@/data/user";
import { cn, stagger } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Switch } from "@/components/ui/Controls";
import { SettingIcon } from "@/components/ui/Icon";
import type { SettingRow } from "@/data/user";
import profilePhoto from "@/public/images/profile-photo.png";

export default function ProfilePage() {
  const router = useRouter();
  const {
    t,
    user,
    theme,
    toggleTheme,
    signOut,
    restartOnboarding,
    showToast,
  } = useApp();

  const rowLabel = (row: SettingRow) => t(row.labelKey);

  return (
    <div>
      <PageHeader title={t("profile")} />

      <Container className="pt-6 lg:pt-8">
        <div className="lg:grid lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:items-start lg:gap-12">
          {/* ---- Identity ---- */}
          <div>
            <div className="flex items-center gap-4">
              <div className="relative shrink-0">
                <div className="relative h-16 w-16 animate-pop-in overflow-hidden rounded-full bg-brand-gradient shadow-float ring-2 ring-card">
                  <Image
                    src={profilePhoto}
                    alt={`${user.name} profile picture`}
                    fill
                    sizes="64px"
                    className="object-cover"
                    preload
                    placeholder="blur"
                  />
                </div>
                <span className="absolute -right-0.5 -bottom-0.5 grid h-6 w-6 place-items-center rounded-full bg-card text-ink-soft ring-1 ring-line">
                  <Camera className="h-3.5 w-3.5" aria-hidden />
                </span>
              </div>

              <div className="min-w-0 animate-fade-up">
                <h1 className="truncate text-[20px] font-bold text-ink">
                  {user.name}
                </h1>
                <div className="mt-1 flex gap-6 text-[12.5px]">
                  <span>
                    <span className="block font-bold text-ink">{user.likes}</span>
                    <span className="text-ink-faint">{t("likes")}</span>
                  </span>
                  <span>
                    <span className="block font-bold text-ink">
                      {user.following}
                    </span>
                    <span className="text-ink-faint">{t("following")}</span>
                  </span>
                </div>
              </div>
            </div>

            <FlameMascot />

            <div className="mt-5 grid grid-cols-2 gap-3">
              <StatCard
                icon={<Flame className="h-4 w-4 text-orange-500" aria-hidden />}
                value={user.hoursListened}
                label={t("hoursListened")}
                index={0}
              />
              <StatCard
                icon={<Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden />}
                value={user.dayPoints}
                label={t("dayPoints")}
                index={1}
              />
            </div>
          </div>

          {/* ---- Settings ---- */}
          <div className="mt-8 lg:mt-0">
            <SettingsGroup title={t("settings")}>
              {settingsRows.map((row, index) => (
                <Link
                  key={row.id}
                  href={row.href ?? "#"}
                  style={{ animationDelay: stagger(index, 45) }}
                  className="flex animate-fade-up items-center gap-3 border-b border-line/70 px-4 py-4 last:border-b-0 transition-colors hover:bg-surface"
                >
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface text-ink-soft">
                    <SettingIcon name={row.icon} className="h-4.5 w-4.5" />
                  </span>
                  <span className="min-w-0 flex-1 text-[14.5px] font-medium text-ink">
                    {rowLabel(row)}
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-ink-faint" aria-hidden />
                </Link>
              ))}
            </SettingsGroup>

            <SettingsGroup title={t("appearance")} className="mt-7">
              {appearanceRows.map((row, index) => {
                const content = (
                  <>
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-surface text-ink-soft">
                      <SettingIcon name={row.icon} className="h-4.5 w-4.5" />
                    </span>
                    <span className="min-w-0 flex-1 text-[14.5px] font-medium text-ink">
                      {rowLabel(row)}
                    </span>
                    {row.kind === "toggle" ? (
                      <Switch
                        checked={theme === "dark"}
                        onChange={toggleTheme}
                        label={rowLabel(row)}
                      />
                    ) : (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-ink-faint"
                        aria-hidden
                      />
                    )}
                  </>
                );

                const className = cn(
                  "flex animate-fade-up items-center gap-3 border-b border-line/70 px-4 py-4 last:border-b-0",
                  row.kind === "link" && "transition-colors hover:bg-surface",
                );

                return row.href ? (
                  <Link
                    key={row.id}
                    href={row.href}
                    className={className}
                    style={{ animationDelay: stagger(index, 45) }}
                  >
                    {content}
                  </Link>
                ) : (
                  <div
                    key={row.id}
                    className={className}
                    style={{ animationDelay: stagger(index, 45) }}
                  >
                    {content}
                  </div>
                );
              })}
            </SettingsGroup>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  restartOnboarding();
                  router.push("/");
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-card py-3.5 text-[14px] font-semibold text-ink ring-1 ring-line transition-all duration-400 ease-out-expo hover:-translate-y-0.5 hover:shadow-card active:scale-[0.98]"
              >
                <RotateCcw className="h-4 w-4" aria-hidden />
                Replay the intro
              </button>

              <button
                type="button"
                onClick={() => {
                  signOut();
                  showToast("Signed out");
                  router.push("/welcome");
                }}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl py-3.5 text-[14px] font-semibold text-red-500 ring-1 ring-transparent transition-colors hover:bg-red-500/10 hover:ring-red-500/20"
              >
                <LogOut className="h-4 w-4" aria-hidden />
                {t("signOut")}
              </button>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}

function SettingsGroup({
  title,
  children,
  className,
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="mb-2 text-[11.5px] font-bold tracking-[0.14em] text-ink-faint uppercase">
        {title}
      </h2>
      <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-line">
        {children}
      </div>
    </section>
  );
}

function StatCard({
  icon,
  value,
  label,
  index,
}: {
  icon: React.ReactNode;
  value: number;
  label: string;
  index: number;
}) {
  return (
    <div
      className="animate-fade-up rounded-2xl bg-card p-4 ring-1 ring-line"
      style={{ animationDelay: stagger(index, 70) }}
    >
      <p className="flex items-center gap-1.5 text-[20px] leading-none font-bold text-ink">
        {icon}
        {value}
      </p>
      <p className="mt-1.5 text-[12px] text-ink-faint">{label}</p>
    </div>
  );
}

/** The flame character from the design — drawn, so no asset is needed. */
function FlameMascot() {
  return (
    <div className="mt-6 grid place-items-center">
      <svg viewBox="0 0 120 140" className="h-32 w-auto animate-float" aria-hidden>
        <defs>
          <linearGradient id="flame-outer" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
          <linearGradient id="flame-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#c4b5fd" />
            <stop offset="100%" stopColor="#60a5fa" />
          </linearGradient>
        </defs>

        <path
          d="M60 8c6 22 30 30 30 58a30 30 0 0 1-60 0c0-12 6-19 10-27 3 5 6 8 9 9-3-14 5-30 11-40Z"
          fill="url(#flame-outer)"
        />
        <path
          d="M60 46c4 12 16 17 16 31a16 16 0 0 1-32 0c0-9 9-17 16-31Z"
          fill="url(#flame-inner)"
          opacity=".75"
        />

        {/* Face */}
        <circle cx="50" cy="72" r="3.4" fill="#fff" />
        <circle cx="70" cy="72" r="3.4" fill="#fff" />
        <path
          d="M54 82c2.6 2.6 9.4 2.6 12 0"
          stroke="#fff"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />

        {/* Sparkles */}
        <path d="M96 22l2.6 6.8L105 32l-6.4 3.2L96 42l-2.6-6.8L87 32l6.4-3.2Z" fill="#a5b4fc" />
        <path d="M22 44l1.8 4.6L28 51l-4.2 2.2L22 58l-1.8-4.8L16 51l4.2-2.4Z" fill="#c4b5fd" />
      </svg>
    </div>
  );
}
