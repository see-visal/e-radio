"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Mic, Plus, Radio, Trash2, Users } from "lucide-react";

import { resolveMany } from "@/lib/media";
import { cn, stagger } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { MediaRow } from "@/components/media/MediaRow";
import { Artwork } from "@/components/ui/Artwork";
import { ChipRow } from "@/components/ui/Controls";
import { BookmarkArt, EmptyState } from "@/components/ui/Feedback";
import type { MenuItem } from "@/components/ui/Menu";
import type { Playable } from "@/types";

type Filter = "all" | "radio" | "podcast" | "artists";

export default function SavedPage() {
  const {
    t,
    saved,
    toggleSaved,
    playlists,
    createPlaylist,
    addToPlaylist,
    showToast,
    hydrated,
  } = useApp();

  const [filter, setFilter] = useState<Filter>("all");
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState("");

  const items = useMemo(() => resolveMany(saved), [saved]);

  const radio = items.filter((i) => i.kind === "program" || i.kind === "episode");
  const podcast = items.filter((i) => i.kind === "ambient");
  const artists = items.filter((i) => i.kind === "song");

  const buckets: { id: Filter; label: string; icon: React.ReactNode; items: Playable[] }[] = [
    { id: "radio", label: "Radio", icon: <Radio className="h-4.5 w-4.5" />, items: radio },
    { id: "podcast", label: "Podcast", icon: <Mic className="h-4.5 w-4.5" />, items: podcast },
    { id: "artists", label: "Artists", icon: <Users className="h-4.5 w-4.5" />, items: artists },
  ];

  const visible =
    filter === "radio"
      ? radio
      : filter === "podcast"
        ? podcast
        : filter === "artists"
          ? artists
          : items;

  /** The ⋮ menu from the design: playlists first, then remove. */
  const savedMenu = (item: Playable): MenuItem[] => [
    {
      id: "create",
      label: t("createPlaylist"),
      icon: <Plus className="h-4 w-4" />,
      onSelect: () => {
        const playlist = createPlaylist("New playlist");
        addToPlaylist(playlist.id, item.id, item.kind === "song" ? "song" : "program");
        showToast(`Added to ${playlist.name}`);
      },
    },
    ...playlists.map((playlist) => ({
      id: playlist.id,
      label: playlist.name,
      onSelect: () => {
        addToPlaylist(playlist.id, item.id, item.kind === "song" ? "song" : "program");
        showToast(`Added to ${playlist.name}`);
      },
    })),
    {
      id: "remove",
      label: t("removeFromSaved"),
      icon: <Trash2 className="h-4 w-4" />,
      danger: true,
      onSelect: () => {
        toggleSaved(item.id);
        showToast("Removed from Saved");
      },
    },
  ];

  if (hydrated && items.length === 0 && playlists.length === 0) {
    return (
      <div>
        <Container className="pt-6 lg:pt-8">
          <h1 className="text-[26px] font-bold tracking-tight text-ink lg:hidden">
            {t("saved")}
          </h1>
        </Container>
        <EmptyState
          art={<BookmarkArt />}
          title="No Saved List"
          body="Save your favorites to find them here."
          action={
            <Link
              href="/discover"
              className="rounded-full bg-brand-gradient-r px-6 py-3 text-[14px] font-semibold text-white shadow-float transition-transform duration-300 active:scale-95"
            >
              {t("discover")}
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div>
      <Container className="pt-6 lg:pt-8">
        <h1 className="animate-fade-down text-[26px] font-bold tracking-tight text-ink lg:hidden">
          {t("saved")}
        </h1>

        <ChipRow
          options={[
            { id: "all" as const, label: "All" },
            { id: "radio" as const, label: "Radio" },
            { id: "podcast" as const, label: "Podcast" },
            { id: "artists" as const, label: "Artists" },
          ]}
          value={filter}
          onChange={setFilter}
          className="mt-4 -mx-5 px-5 lg:mx-0 lg:mt-0 lg:px-0"
        />
      </Container>

      <Container className="pt-4">
        {filter === "all" ? (
          <div className="grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
            {/* Create a playlist */}
            {creating ? (
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  const playlist = createPlaylist(draft);
                  setDraft("");
                  setCreating(false);
                  showToast(`Created ${playlist.name}`);
                }}
                className="flex animate-pop-in items-center gap-3 rounded-2xl bg-card p-2 ring-1 ring-line"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-surface text-brand-600">
                  <Plus className="h-5 w-5" aria-hidden />
                </span>
                <input
                  autoFocus
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onBlur={() => setCreating(false)}
                  placeholder="Playlist name"
                  aria-label="Playlist name"
                  className="min-w-0 flex-1 bg-transparent text-[15px] text-ink outline-none placeholder:text-ink-faint"
                />
              </form>
            ) : (
              <button
                type="button"
                onClick={() => setCreating(true)}
                className="flex animate-fade-up items-center gap-3 rounded-2xl p-2 text-left transition-colors duration-300 hover:bg-card"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-card text-ink-soft ring-1 ring-line">
                  <Plus className="h-5 w-5" aria-hidden />
                </span>
                <span className="text-[15px] font-semibold text-ink">
                  {t("createPlaylist")}
                </span>
              </button>
            )}

            {/* Playlists */}
            {playlists.map((playlist, index) => {
              const cover = resolveMany([
                ...playlist.programIds,
                ...playlist.songIds,
              ])[0];
              return (
                <Link
                  key={playlist.id}
                  href={`/saved/${playlist.id}`}
                  style={{ animationDelay: stagger(index + 1, 45) }}
                  className="flex animate-fade-up items-center gap-3 rounded-2xl p-2 transition-colors duration-300 hover:bg-card"
                >
                  {cover ? (
                    <Artwork
                      gradient={cover.cover}
                      pattern={cover.pattern}
                      seed={playlist.id}
                      rounded="rounded-xl"
                      className="h-12 w-12"
                    />
                  ) : (
                    <span className="h-12 w-12 rounded-xl bg-line" />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-ink">
                      {playlist.name}
                    </span>
                    <span className="block truncate text-[12px] text-ink-faint">
                      Playlist • {playlist.owner}
                    </span>
                  </span>
                </Link>
              );
            })}

            {/* Category summaries */}
            {buckets.filter((bucket) => bucket.id !== "artists").map((bucket, index) => (
              <button
                key={bucket.id}
                type="button"
                onClick={() => setFilter(bucket.id)}
                style={{ animationDelay: stagger(index + 2, 45) }}
                className="flex animate-fade-up items-center gap-3 rounded-2xl p-2 text-left transition-colors duration-300 hover:bg-card"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-card text-brand-600 ring-1 ring-line">
                  {bucket.icon}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[15px] font-semibold text-ink">
                    {bucket.label}
                  </span>
                  <span className="block text-[12px] text-ink-faint">
                    {bucket.items.length}
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : visible.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-line px-5 py-10 text-center text-[14px] text-ink-faint">
            Nothing saved here yet.
          </p>
        ) : (
          <div className={cn("grid gap-1 md:grid-cols-2 2xl:grid-cols-3")}>
            {visible.map((item, index) => (
              <MediaRow
                key={item.id}
                item={item}
                index={index}
                queue={visible.map((i) => i.id)}
                menuOverride={savedMenu(item)}
              />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
