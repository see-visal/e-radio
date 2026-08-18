"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import { Download, Play, Trash2 } from "lucide-react";

import { resolveMany } from "@/lib/media";
import { useApp } from "@/components/providers/AppProvider";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaRow } from "@/components/media/MediaRow";
import { Artwork } from "@/components/ui/Artwork";
import { MoreMenu } from "@/components/ui/Menu";

/** Playlist detail — the collage cover, counts and the two grouped lists. */
export default function PlaylistPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { playlists, showToast, addDownload, t } = useApp();
  const { play } = usePlayer();

  const playlist = playlists.find((entry) => entry.id === id);
  if (!playlist) notFound();

  const radio = resolveMany(playlist.programIds);
  const songs = resolveMany(playlist.songIds);
  const all = [...radio, ...songs];
  const collage = all.slice(0, 4);

  return (
    <div>
      <PageHeader title={playlist.name} />

      <Container className="pt-6 lg:pt-8">
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-end lg:gap-8 lg:text-left">
          {/* Cover collage */}
          <div className="grid h-32 w-32 animate-pop-in grid-cols-2 grid-rows-2 overflow-hidden rounded-2xl shadow-card lg:h-44 lg:w-44">
            {collage.length > 0 ? (
              collage.map((item, index) => (
                <Artwork
                  key={`${item.id}-${index}`}
                  gradient={item.cover}
                  pattern={item.pattern}
                  seed={item.id}
                  rounded="rounded-none"
                  className="h-full w-full"
                />
              ))
            ) : (
              <span className="col-span-2 row-span-2 bg-line" />
            )}
          </div>

          <div className="mt-4 animate-fade-up lg:mt-0 lg:pb-2">
            <h1 className="text-[24px] leading-tight font-bold text-ink lg:text-[34px]">
              {playlist.name}
            </h1>
            <p className="mt-1 text-[13.5px] text-ink-soft">by {playlist.owner}</p>
            <p className="mt-0.5 text-[13.5px] text-ink-faint">
              {radio.length} Radio • {songs.length} {t("song")}
            </p>

            <div className="mt-4 flex items-center justify-center gap-3 lg:justify-start">
              <button
                type="button"
                onClick={() => {
                  all.forEach((item) => addDownload(item.id));
                  showToast("Download Started");
                }}
                aria-label={t("download")}
                className="grid h-11 w-11 place-items-center rounded-full text-ink-soft transition-colors hover:bg-card hover:text-ink"
              >
                <Download className="h-5 w-5" aria-hidden />
              </button>

              <button
                type="button"
                onClick={() => all[0] && play(all[0].id, all.map((i) => i.id))}
                disabled={!all.length}
                aria-label="Play playlist"
                className="grid h-14 w-14 place-items-center rounded-full bg-brand-gradient-r text-white shadow-float transition-transform duration-400 ease-spring hover:scale-105 active:scale-95 disabled:opacity-40"
              >
                <Play className="h-6 w-6 translate-x-0.5 fill-current" aria-hidden />
              </button>

              <MoreMenu
                variant="horizontal"
                label="Playlist options"
                items={[
                  {
                    id: "share",
                    label: t("copyLink"),
                    onSelect: () => showToast("Link Copied"),
                  },
                  {
                    id: "delete",
                    label: "Delete playlist",
                    icon: <Trash2 className="h-4 w-4" />,
                    danger: true,
                    onSelect: () => showToast("Playlists are read-only in this mockup"),
                  },
                ]}
                buttonClassName="h-11 w-11"
              />
            </div>
          </div>
        </div>

        {radio.length > 0 && (
          <section className="pt-8">
            <h2 className="text-[17px] font-bold text-ink lg:text-[21px]">Radio</h2>
            <div className="mt-2 grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
              {radio.map((item, index) => (
                <MediaRow
                  key={item.id}
                  item={item}
                  index={index}
                  queue={all.map((i) => i.id)}
                />
              ))}
            </div>
          </section>
        )}

        {songs.length > 0 && (
          <section className="pt-8">
            <h2 className="text-[17px] font-bold text-ink lg:text-[21px]">
              {t("song")}
            </h2>
            <div className="mt-2 grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
              {songs.map((item, index) => (
                <MediaRow
                  key={item.id}
                  item={item}
                  index={index}
                  queue={all.map((i) => i.id)}
                />
              ))}
            </div>
          </section>
        )}
      </Container>
    </div>
  );
}
