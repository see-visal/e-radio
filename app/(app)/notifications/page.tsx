"use client";

import Link from "next/link";
import { BellOff, EyeOff, MinusCircle } from "lucide-react";

import { notifications } from "@/data/notifications";
import { cn, stagger } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Artwork, Avatar } from "@/components/ui/Artwork";
import { BellArt, EmptyState } from "@/components/ui/Feedback";
import { MoreMenu } from "@/components/ui/Menu";
import type { NotificationItem } from "@/types";

export default function NotificationsPage() {
  const {
    t,
    dismissedNotifications,
    dismissNotification,
    mutedSources,
    muteSource,
    showToast,
    hydrated,
  } = useApp();

  const visible = notifications.filter(
    (item) =>
      !dismissedNotifications.includes(item.id) &&
      !mutedSources.includes(item.source),
  );

  const important = visible.filter((item) => item.important);
  const more = visible.filter((item) => !item.important);

  const menuFor = (item: NotificationItem) => [
    {
      id: "hide",
      label: "Hide this notification",
      icon: <EyeOff className="h-4 w-4" />,
      onSelect: () => {
        dismissNotification(item.id);
        showToast("Notification hidden");
      },
    },
    {
      id: "fewer",
      label: `Show fewer from ${item.source}`,
      icon: <MinusCircle className="h-4 w-4" />,
      onSelect: () => showToast(`You'll see fewer from ${item.source}`),
    },
    {
      id: "off",
      label: `Turn off all from ${item.source}`,
      icon: <BellOff className="h-4 w-4" />,
      onSelect: () => {
        muteSource(item.source);
        showToast(`Turned off ${item.source}`);
      },
    },
  ];

  return (
    <div>
      <PageHeader title={t("notifications")} />

      {hydrated && visible.length === 0 ? (
        <EmptyState
          art={<BellArt />}
          title="No notifications"
          body="New updates will appear here."
          action={
            <Link
              href="/settings/notifications"
              className="rounded-full bg-card px-5 py-2.5 text-[13.5px] font-semibold text-ink-soft ring-1 ring-line transition-colors hover:text-ink"
            >
              Notification settings
            </Link>
          }
        />
      ) : (
        <Container className="pt-4 lg:pt-8">
          {important.length > 0 && (
            <Section title="Important" items={important} menuFor={menuFor} />
          )}
          {more.length > 0 && (
            <Section
              title="More notifications"
              items={more}
              menuFor={menuFor}
              className="mt-2 border-t border-line/70 pt-5"
            />
          )}
        </Container>
      )}
    </div>
  );
}

function Section({
  title,
  items,
  menuFor,
  className,
}: {
  title: string;
  items: NotificationItem[];
  menuFor: (item: NotificationItem) => {
    id: string;
    label: string;
    icon?: React.ReactNode;
    onSelect?: () => void;
  }[];
  className?: string;
}) {
  return (
    <section className={className}>
      <h2 className="mb-2 text-[15px] font-bold text-ink lg:text-[18px]">
        {title}
      </h2>

      <div className="grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
        {items.map((item, index) => (
          <Link
            key={item.id}
            href={item.href}
            style={{ animationDelay: stagger(index, 45) }}
            className={cn(
              "group flex min-w-0 animate-fade-up items-start gap-3 rounded-2xl p-2.5 transition-colors duration-300 hover:bg-card",
            )}
          >
            <span className="relative mt-1 flex shrink-0 items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden />
              <Avatar
                gradient={item.avatar}
                seed={item.id}
                className="h-9 w-9"
              />
            </span>

            <span className="min-w-0 flex-1">
              <span className="line-clamp-2 text-[14px] leading-snug font-semibold text-ink">
                {item.title}
              </span>
              <span className="mt-1 block text-[11.5px] text-ink-faint">
                {item.timeAgo}
              </span>
            </span>

            <Artwork
              gradient={item.thumb}
              pattern={item.pattern}
              seed={`${item.id}-thumb`}
              rounded="rounded-xl"
              className="h-12 w-12 shrink-0"
            />

            <MoreMenu items={menuFor(item)} className="mt-1" />
          </Link>
        ))}
      </div>
    </section>
  );
}
