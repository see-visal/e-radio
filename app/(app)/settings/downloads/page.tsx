"use client";

import Link from "next/link";
import { RefreshCw, Trash2 } from "lucide-react";

import { resolvePlayable } from "@/lib/media";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ErrorBadge, MediaRow } from "@/components/media/MediaRow";
import { BoxArt, EmptyState } from "@/components/ui/Feedback";

export default function DownloadsPage() {
  const { t, downloads, removeDownload, retryDownload, showToast, hydrated } =
    useApp();

  const rows = downloads
    .map((download) => ({ download, item: resolvePlayable(download.episodeId) }))
    .filter((entry): entry is { download: typeof downloads[number]; item: NonNullable<ReturnType<typeof resolvePlayable>> } =>
      Boolean(entry.item),
    );

  return (
    <div>
      <PageHeader title={t("downloads")} />

      {hydrated && rows.length === 0 ? (
        <EmptyState
          art={<BoxArt />}
          title="No Downloads"
          body="Download content to listen offline"
          action={
            <Link
              href="/discover"
              className="rounded-full bg-brand-gradient-r px-6 py-3 text-[14px] font-semibold text-white shadow-float transition-transform duration-300 active:scale-95"
            >
              {t("discover")}
            </Link>
          }
        />
      ) : (
        <Container className="pt-4 lg:pt-8">
          <div className="grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
            {rows.map(({ download, item }, index) => {
              const failed = download.state === "failed";

              return (
                <MediaRow
                  key={download.id}
                  item={item}
                  index={index}
                  queue={rows.map((entry) => entry.item.id)}
                  badge={failed ? <ErrorBadge /> : undefined}
                  menuOverride={[
                    ...(failed
                      ? [
                          {
                            id: "retry",
                            label: "Try downloading again?",
                            icon: <RefreshCw className="h-4 w-4" />,
                            onSelect: () => {
                              retryDownload(download.id);
                              showToast("Download Started");
                            },
                          },
                        ]
                      : []),
                    {
                      id: "delete",
                      label: "Delete from downloads",
                      icon: <Trash2 className="h-4 w-4" />,
                      danger: true,
                      onSelect: () => {
                        removeDownload(download.id);
                        showToast("Removed from downloads");
                      },
                    },
                  ]}
                />
              );
            })}
          </div>
        </Container>
      )}
    </div>
  );
}
