"use client";

import Link from "next/link";

import { ambientMoods, ambientTracks } from "@/data/music";
import { ambientToPlayable } from "@/lib/media";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaRow } from "@/components/media/MediaRow";

/** Tabbed track browser opened by the Discover section's See all action. */
export function AmbientBrowser() {
  const tracks = ambientTracks.map(ambientToPlayable);

  return (
    <div>
      <PageHeader title="Ambient Music" className="border-b-0" />

      <Container className="!px-4 pt-2 pb-8 lg:!px-8 lg:pt-8 lg:pb-12">
        <nav
          aria-label="Ambient categories"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:px-0"
        >
          {ambientMoods.map((mood, index) => (
            <Link
              key={mood.id}
              href={`/library/ambient/${mood.id}`}
              aria-current={index === 0 ? "page" : undefined}
              className={
                index === 0
                  ? "shrink-0 rounded-full bg-brand-400 px-3.5 py-2 text-[14px] font-semibold text-white shadow-[0_6px_16px_rgba(122,90,240,0.2)]"
                  : "shrink-0 rounded-full bg-card px-3.5 py-2 text-[14px] font-medium text-ink-soft transition-colors hover:text-ink"
              }
            >
              {mood.label}
            </Link>
          ))}
        </nav>

        <div className="mt-4 grid gap-2 md:grid-cols-2 2xl:grid-cols-3">
          {tracks.map((item, index) => (
            <MediaRow
              key={item.id}
              item={item}
              index={index}
              queue={tracks.map((track) => track.id)}
              showPlayButton={false}
              className="!gap-2 !rounded-xl !p-0"
              artworkClassName="!h-14 !w-14 !rounded-xl"
              titleClassName="!text-[16px] !font-semibold"
              subtitleClassName="!mt-0.5 !text-[14px] !text-ink-faint"
              menuButtonClassName="!h-10 !w-8 !text-ink"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
