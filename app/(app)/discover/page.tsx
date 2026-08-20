"use client";

import Link from "next/link";
import { Bell, Mic } from "lucide-react";

import {
  forYouEpisodeIds,
  forYouProgramIds,
  jumpBackInIds,
  newReleaseEpisodeIds,
  recommendedEpisodeIds,
  trendingEpisodeIds,
} from "@/data/collections";
import { ambientMoods, artists } from "@/data/music";
import { onAirProgram } from "@/data/programs";
import { greeting } from "@/lib/utils";
import { resolveMany } from "@/lib/media";
import { useMounted } from "@/hooks/useMounted";
import { useApp } from "@/components/providers/AppProvider";
import { OnAirCard } from "@/components/discover/OnAirCard";
import { Container } from "@/components/layout/Container";
import { ProfilePopover } from "@/components/layout/ProfilePopover";
import {
  CompactCard,
  MediaTile,
  PosterCard,
} from "@/components/media/MediaCards";
import { MediaRow } from "@/components/media/MediaRow";
import { ArtistChip, MoodTile } from "@/components/library/Tiles";
import { SectionHeader } from "@/components/ui/SectionHeader";

const forYou = resolveMany([
  forYouProgramIds[0],
  forYouProgramIds[1],
  forYouEpisodeIds[0],
  forYouEpisodeIds[1],
  forYouProgramIds[2],
  forYouProgramIds[3],
]);
const trending = resolveMany(trendingEpisodeIds);
const newReleases = resolveMany(newReleaseEpisodeIds);
const jumpBackIn = resolveMany(jumpBackInIds.map((entry) => entry.id));
const recommended = resolveMany(recommendedEpisodeIds);

const DISCOVER_RAIL =
  "rail no-scrollbar -mx-5 gap-1.5 px-5 pb-1 lg:mx-0 lg:grid lg:overflow-visible lg:px-0";

export default function DiscoverPage() {
  const mounted = useMounted();
  const { user, t } = useApp();
  const hello = mounted ? greeting(new Date().getHours()) : "Welcome back";

  return (
    <div>
      {/* ---- Greeting (phone only; the web top bar covers this) ---- */}
      <Container className="flex items-center gap-3 pt-6 lg:hidden">
        <ProfilePopover className="shrink-0 [&>button]:h-11 [&>button]:w-11" />
        <div className="min-w-0 flex-1">
          <p className="text-[12px] text-ink-faint">{hello}</p>
          <p className="truncate text-[17px] font-bold text-ink">
            {user.name.split(" ")[0]}
          </p>
        </div>
        <Link
          href="/notifications"
          aria-label={t("notifications")}
          className="relative grid h-10 w-10 place-items-center rounded-full bg-card text-ink-soft ring-1 ring-line"
        >
          <Bell className="h-4.5 w-4.5" aria-hidden />
          <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-red-500 animate-blink" />
        </Link>
      </Container>

      {/* ---- On Air ---- */}
      <Container className="pt-5 lg:pt-8">
        <div className="mb-5 flex items-center gap-3">
          <Mic className="h-7 w-7 text-ink lg:h-8 lg:w-8" aria-hidden />
          <h2 className="text-[25px] font-bold text-ink lg:text-[30px]">
            {t("onAir")}
          </h2>
        </div>
        <OnAirCard
          program={onAirProgram}
          queue={[onAirProgram.id, ...trending.map((i) => i.id)]}
          className="aspect-[1.45] lg:aspect-[1.75]"
        />
      </Container>

      {/* ---- For You ---- */}
      <Container className="pt-8 lg:pt-12">
        <SectionHeader title={t("forYou")} href="/discover/for-you" action={t("seeAll")} />
        <div className={`${DISCOVER_RAIL} mt-3 lg:grid-cols-4 lg:gap-3 2xl:grid-cols-6`}>
          {forYou.map((item, index) => (
            <PosterCard
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              queue={forYou.map((i) => i.id)}
              compact
              showPlayButton={false}
              className="h-32 w-32 shrink-0 snap-start lg:h-52 lg:w-auto lg:min-w-0"
            />
          ))}
        </div>
      </Container>

      {/* ---- Trending programs ---- */}
      <Container className="pt-8 lg:pt-12">
        <SectionHeader
          title={t("trendingPrograms")}
          href="/discover/trending"
          action={t("seeAll")}
        />
        <div className="mt-2 grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
          {trending.slice(0, 6).map((item, index) => (
            <MediaRow
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              queue={trending.map((i) => i.id)}
              showPlayButton={false}
            />
          ))}
        </div>
      </Container>

      {/* ---- New releases ---- */}
      <Container className="pt-8 lg:pt-12">
        <SectionHeader
          title={t("newReleases")}
          href="/discover/new-releases"
          action={t("seeAll")}
        />
        <div className="mt-2 grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
          {newReleases.slice(0, 6).map((item, index) => (
            <MediaRow
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              queue={newReleases.map((i) => i.id)}
              showPlayButton={false}
            />
          ))}
        </div>
      </Container>

      {/* ---- Jump back in ---- */}
      <Container className="pt-8 lg:pt-12">
        <SectionHeader
          title={t("jumpBackIn")}
          href="/discover/jump-back-in"
          action={t("seeAll")}
        />
        <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-3 2xl:grid-cols-4">
          {jumpBackIn.map((item, index) => (
            <CompactCard
              key={`${item.id}-${index}`}
              item={item}
              index={index}
            />
          ))}
        </div>
      </Container>

      {/* ---- Recommended programs ---- */}
      <Container className="pt-8 lg:pt-12">
        <SectionHeader
          title={t("recommendedPrograms")}
          href="/discover/recommended"
          action={t("seeAll")}
        />
        <div className={`${DISCOVER_RAIL} mt-3 lg:grid-cols-4 lg:gap-3 2xl:grid-cols-6`}>
          {recommended.slice(0, 6).map((item, index) => (
            <MediaTile
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              queue={recommended.map((i) => i.id)}
              showPlayButton={false}
              className="w-32 shrink-0 snap-start lg:w-auto lg:min-w-0"
            />
          ))}
        </div>
      </Container>

      {/* ---- Ambient Music ---- */}
      <Container className="pt-8 pb-8 lg:pt-12 lg:pb-12">
        <SectionHeader
          title="Ambient Music"
          href="/library/ambient"
          action={t("seeAll")}
        />
        <div className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-5">
          {ambientMoods.map((mood, index) => (
            <MoodTile
              key={mood.id}
              mood={mood}
              index={index}
              className="aspect-[2.08]"
            />
          ))}
        </div>
      </Container>

      {/* ---- Song ---- */}
      <Container className="pt-8 pb-8 lg:pt-12 lg:pb-12">
        <SectionHeader
          title="Song"
          href="/library/song"
          action={t("seeAll")}
        />
        <div className="mt-3 grid grid-cols-4 gap-x-2.5 gap-y-3 sm:grid-cols-5 sm:gap-x-4 sm:gap-y-4">
          {artists.map((artist, index) => (
            <ArtistChip
              key={artist.id}
              artist={artist}
              index={index}
              className="w-auto min-w-0"
              avatarClassName="h-20 w-20 sm:h-24 sm:w-24"
              labelClassName="text-[13px] leading-tight sm:text-[15px]"
            />
          ))}
        </div>
      </Container>

    </div>
  );
}
