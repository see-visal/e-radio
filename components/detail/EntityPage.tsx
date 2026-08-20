"use client";

import { Check, Play, UserPlus } from "lucide-react";

import { cn, formatCount } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { usePlayer } from "@/components/providers/PlayerProvider";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaRow } from "@/components/media/MediaRow";
import { Avatar } from "@/components/ui/Artwork";
import type { Gradient, ArtPattern, Playable } from "@/types";

export interface EntitySection {
  id: string;
  title: string;
  items: Playable[];
}

/**
 * Shared landing page for a program or an artist — identical layout in the
 * design, only the metadata line differs.
 */
export function EntityPage({
  id,
  name,
  meta,
  followers,
  cover,
  pattern,
  sections,
  description,
  showPlayButton = true,
}: {
  id: string;
  name: string;
  meta: string;
  followers: number;
  cover: Gradient;
  pattern: ArtPattern;
  sections: EntitySection[];
  description?: string;
  showPlayButton?: boolean;
}) {
  const { t, isFollowing, toggleFollow, showToast } = useApp();
  const { play } = usePlayer();

  const following = isFollowing(id);
  const latest = sections.find((s) => s.items.length)?.items ?? [];
  const allIds = sections.flatMap((s) => s.items.map((i) => i.id));

  return (
    <div>
      <PageHeader title={name} />

      <Container className="pt-6 lg:pt-8">
        {/* ---- Identity ---- */}
        <div className="flex flex-col items-center text-center lg:flex-row lg:items-end lg:gap-6 lg:text-left">
          <Avatar
            gradient={cover}
            pattern={pattern}
            seed={id}
            label={name
              .split(" ")
              .slice(0, 2)
              .map((w) => w[0])
              .join("")}
            className="h-24 w-24 animate-pop-in text-[22px] shadow-card lg:h-32 lg:w-32 lg:text-[28px]"
          />

          <div className="mt-4 animate-fade-up lg:mt-0 lg:pb-2">
            <h1 className="text-[24px] leading-tight font-bold text-ink lg:text-[34px]">
              {name}
            </h1>
            <p className="mt-1 text-[13.5px] text-ink-soft">{meta}</p>
            <p className="mt-0.5 text-[13.5px] text-ink-faint">
              {formatCount(followers)} {t("followers")}
            </p>
          </div>
        </div>

        {description && (
          <p className="mx-auto mt-4 max-w-2xl animate-fade-up text-center text-[14px] leading-6 text-ink-soft lg:mx-0 lg:text-left">
            {description}
          </p>
        )}

        {/* ---- Actions ---- */}
        <div className="mt-5 flex animate-fade-up items-center justify-center gap-3 lg:justify-start">
          <button
            type="button"
            onClick={() => {
              if (latest[0]) play(latest[0].id, allIds);
            }}
            disabled={!latest.length}
            className="flex items-center gap-2 rounded-full bg-brand-gradient-r px-6 py-3 text-[14.5px] font-semibold text-white shadow-float transition-transform duration-400 ease-spring hover:scale-[1.03] active:scale-95 disabled:opacity-40"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden />
            {t("playLatest")}
          </button>

          <button
            type="button"
            onClick={() => {
              toggleFollow(id);
              showToast(following ? `Unfollowed ${name}` : `Following ${name}`);
            }}
            aria-pressed={following}
            className={cn(
              "flex items-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-semibold transition-all duration-400 ease-spring active:scale-95",
              following
                ? "bg-brand-50 text-brand-600 ring-1 ring-brand-200"
                : "bg-card text-ink-soft ring-1 ring-line hover:text-ink",
            )}
          >
            {following ? (
              <Check className="h-4 w-4" aria-hidden />
            ) : (
              <UserPlus className="h-4 w-4" aria-hidden />
            )}
            {following ? t("following") : t("follow")}
          </button>
        </div>

        {/* ---- Sections ---- */}
        {sections.map((section) => (
          <section key={section.id} className="pt-8 lg:pt-10">
            <h2 className="text-[17px] font-bold text-ink lg:text-[21px]">
              {section.title}
            </h2>
            {section.items.length === 0 ? (
              <p className="mt-3 rounded-2xl border border-dashed border-line px-4 py-6 text-center text-[13.5px] text-ink-faint">
                Nothing here yet.
              </p>
            ) : (
              <div className="mt-2 grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
                {section.items.map((item, index) => (
                  <MediaRow
                    key={`${section.id}-${item.id}-${index}`}
                    item={item}
                    index={index}
                    queue={section.items.map((i) => i.id)}
                    showPlayButton={showPlayButton}
                  />
                ))}
              </div>
            )}
          </section>
        ))}
      </Container>
    </div>
  );
}
