"use client";

import Link from "next/link";
import Image from "next/image";
import { Bell } from "lucide-react";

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
        <Link
          href="/profile"
          className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full bg-brand-gradient shadow-float"
        >
          <Image
            src="/images/profile.png"
            alt={`${user.name} profile picture`}
            fill
            sizes="44px"
            className="object-cover"
          />
        </Link>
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
        <div className="mb-3 flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-blink" />
          <h2 className="text-[16px] font-bold text-ink lg:text-[21px]">
            {t("onAir")}
          </h2>
        </div>
        <OnAirCard
          program={onAirProgram}
          queue={[onAirProgram.id, ...trending.map((i) => i.id)]}
          className="h-52 lg:h-64"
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
              showProfile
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
              className="w-32 shrink-0 snap-start lg:w-auto lg:min-w-0"
            />
          ))}
        </div>
      </Container>

      {/* ---- Ambient Music ---- */}
      <Container className="pt-8 lg:pt-12">
        <SectionHeader
          title={t("ambientMusic")}
          href="/library/ambient"
          action={t("seeAll")}
        />
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
          {ambientMoods.map((mood, index) => (
            <MoodTile
              key={mood.id}
              mood={mood}
              index={index}
              className="h-20 lg:h-24"
            />
          ))}
        </div>
      </Container>

      {/* ---- Song ---- */}
      <Container className="pt-8 pb-8 lg:pt-12 lg:pb-12">
        <SectionHeader
          title={t("song")}
          href="/library/song"
          action={t("seeAll")}
        />
        <div className="mt-3 grid grid-cols-5 gap-x-1 gap-y-4 sm:grid-cols-7 lg:flex lg:gap-5">
          {artists.map((artist, index) => (
            <ArtistChip
              key={artist.id}
              artist={artist}
              index={index}
              className="w-full lg:w-20"
              avatarClassName="h-12 w-12 text-[12px] lg:h-16 lg:w-16 lg:text-[15px]"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
