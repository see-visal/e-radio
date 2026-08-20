"use client";

import { notifications } from "@/data/notifications";
import { stagger } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { Switch } from "@/components/ui/Controls";
import { EmptyState, SparkArt } from "@/components/ui/Feedback";

/** Distinct sources a listener can mute individually. */
const sources = [...new Set(notifications.map((item) => item.source))];

export default function NotificationSettingsPage() {
  const {
    t,
    allowNotifications,
    setAllowNotifications,
    mutedSources,
    muteSource,
    unmuteSource,
    showToast,
  } = useApp();

  return (
    <div>
      <PageHeader title={t("notifications")} />

      <Container className="pt-4 lg:pt-8">
        <div className="flex animate-fade-up items-center gap-3 rounded-2xl bg-card px-4 py-4 ring-1 ring-line lg:max-w-2xl">
          <span className="min-w-0 flex-1 text-[14.5px] font-medium text-ink">
            Allow notifications
          </span>
          <Switch
            checked={allowNotifications}
            onChange={() => setAllowNotifications(!allowNotifications)}
            label="Allow notifications"
          />
        </div>

        {allowNotifications ? (
          <section className="pt-7 lg:max-w-2xl">
            <h2 className="mb-2 text-[11.5px] font-bold tracking-[0.14em] text-ink-faint uppercase">
              Sources
            </h2>
            <div className="overflow-hidden rounded-3xl bg-card ring-1 ring-line">
              {sources.map((source, index) => {
                const muted = mutedSources.includes(source);
                return (
                  <div
                    key={source}
                    style={{ animationDelay: stagger(index, 45) }}
                    className="flex animate-fade-up items-center gap-3 border-b border-line/70 px-4 py-4 last:border-b-0"
                  >
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[14.5px] font-medium text-ink">
                        {source}
                      </span>
                      <span className="block text-[12px] text-ink-faint">
                        {muted ? "Muted" : "Alerts on"}
                      </span>
                    </span>
                    <Switch
                      checked={!muted}
                      onChange={() => {
                        if (!muted) {
                          muteSource(source);
                          showToast(`Turned off ${source}`);
                        } else {
                          unmuteSource(source);
                          showToast(`Turned on ${source}`);
                        }
                      }}
                      label={source}
                    />
                  </div>
                );
              })}
            </div>
          </section>
        ) : (
          <EmptyState
            art={<SparkArt />}
            title="Turn on to get the latest updates"
            body="We'll let you know when a program you follow goes live."
          />
        )}
      </Container>
    </div>
  );
}
