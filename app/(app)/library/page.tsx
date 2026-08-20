"use client";

import Link from "next/link";
import { Search } from "lucide-react";

import {
  allHitsEpisodeIds,
  dailyChoiceEpisodeIds,
  dailyChoiceProgramIds,
  specialEpisodeIds,
} from "@/data/collections";
import { ambientMoods, artists } from "@/data/music";
import { resolveMany } from "@/lib/media";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/AppProvider";
import { Container } from "@/components/layout/Container";
import { ArtistChip, MoodTile } from "@/components/library/Tiles";
import { MediaTile, PosterCard } from "@/components/media/MediaCards";
import { SectionHeader } from "@/components/ui/SectionHeader";

const dailyChoice = resolveMany([
  ...dailyChoiceProgramIds,
  ...dailyChoiceEpisodeIds,
]);
const allHits = resolveMany(allHitsEpisodeIds);
const special = resolveMany(specialEpisodeIds);

/** Horizontal rail that bleeds to the container edges on every breakpoint. */
const RAIL = "rail no-scrollbar -mx-5 px-5 pb-1 lg:-mx-8 lg:px-8";

export default function LibraryPage() {
  const { t } = useApp();

  return (
    <div>
      <Container className="pt-6 lg:pt-8">
        <h1 className="animate-fade-down text-[26px] font-bold tracking-tight text-ink lg:hidden">
          {t("library")}
        </h1>

        <Link
          href="/search"
          className="mt-3 flex animate-fade-up items-center gap-2.5 rounded-2xl bg-card px-4 py-3 text-ink-faint ring-1 ring-line transition-all duration-400 ease-out-expo hover:-translate-y-0.5 hover:ring-brand-200 lg:mt-0 lg:max-w-xl"
        >
          <Search className="h-4.5 w-4.5 text-brand-600" aria-hidden />
          <span className="text-[14px]">{t("searchPlaceholder")}</span>
        </Link>
      </Container>

      {/* ---- Daily Choice ---- */}
      <Container className="pt-7 lg:pt-10">
        <SectionHeader
          title={t("dailyChoice")}
          href="/library/daily-choice"
          action={t("seeAll")}
        />
        <div className={cn(RAIL, "mt-3")}>
          {dailyChoice.map((item, index) => (
            <PosterCard
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              queue={dailyChoice.map((i) => i.id)}
              showPlayButton={false}
              className="h-32 w-40 shrink-0 snap-start lg:h-40 lg:w-52"
            />
          ))}
        </div>
      </Container>

      {/* ---- All Hits ---- */}
      <Container className="pt-7 lg:pt-10">
        <SectionHeader
          title={t("allHits")}
          href="/library/all-hits"
          action={t("seeAll")}
        />
        <div className={cn(RAIL, "mt-3")}>
          {allHits.map((item, index) => (
            <MediaTile
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              queue={allHits.map((i) => i.id)}
              showPlayButton={false}
              className="w-40 shrink-0 snap-start lg:w-48"
            />
          ))}
        </div>
      </Container>

      {/* ---- Special by E-Radio ---- */}
      <Container className="pt-7 lg:pt-10">
        <SectionHeader
          title={t("specialByERadio")}
          href="/library/special"
          action={t("seeAll")}
        />
        <div className={cn(RAIL, "mt-3")}>
          {special.map((item, index) => (
            <MediaTile
              key={`${item.id}-${index}`}
              item={item}
              index={index}
              queue={special.map((i) => i.id)}
              showPlayButton={false}
              className="w-40 shrink-0 snap-start lg:w-48"
            />
          ))}
        </div>
      </Container>

      {/* ---- Categories ---- */}
      <Container className="pt-7 lg:pt-10">
        <SectionHeader
          title="Categories"
          href="/library/ambient"
          action={t("seeAll")}
        />
        <div className="mt-3 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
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
      <Container className="pt-7 lg:pt-10">
        <SectionHeader title={t("song")} href="/library/song" action={t("seeAll")} />
        <div className={cn(RAIL, "mt-3")}>
          {artists.map((artist, index) => (
            <ArtistChip key={artist.id} artist={artist} index={index} />
          ))}
        </div>
      </Container>
    </div>
  );
}
