import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";

import { ambientMoodById, ambientMoods, ambientTrackById, ambientTracks } from "@/data/music";
import { ambientToPlayable } from "@/lib/media";
import { AmbientBackButton } from "@/components/library/AmbientBackButton";
import { Container } from "@/components/layout/Container";
import { MediaRow } from "@/components/media/MediaRow";

const RELAXING_TRACK_ORDER = [
  "soft-focus",
  "flow-state",
  "quiet-morning",
  "sunset-vibes",
  "tranquil-nights",
  "waves-of-serenity",
  "inspire-and-create",
  "midnight-clouds",
  "gentle-rainfall",
  "ethereal-dreams",
  "dreaming-in-blue",
  "calm-productivity",
];

export function generateStaticParams() {
  return ambientMoods.map((mood) => ({ mood: mood.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/library/ambient/[mood]">): Promise<Metadata> {
  const { mood } = await params;
  const found = ambientMoodById.get(mood);
  return { title: found ? `${found.label} · Ambient Music` : "Ambient Music" };
}

export default async function AmbientMoodPage({
  params,
}: PageProps<"/library/ambient/[mood]">) {
  const { mood } = await params;
  const found = ambientMoodById.get(mood);
  if (!found) notFound();

  const orderedTracks = found.id === "relaxing"
    ? RELAXING_TRACK_ORDER.map((id) => ambientTrackById.get(id)).filter(
        (track): track is (typeof ambientTracks)[number] => Boolean(track),
      )
    : [
        ...ambientTracks.filter((track) => track.moods.includes(found.id)),
        ...ambientTracks.filter((track) => !track.moods.includes(found.id)),
      ];
  const tracks = orderedTracks.map(ambientToPlayable);

  return (
    <div
      className="min-h-dvh text-white"
      style={{ backgroundColor: found.detailBackground }}
    >
      <div className="relative mx-auto h-[272px] w-full max-w-[900px] overflow-hidden sm:h-[360px]">
        <AmbientBackButton />

        <Image
          src={found.imageSrc}
          alt={`${found.label} ambient music`}
          width={705}
          height={339}
          priority
          className="absolute top-[62px] left-0 h-auto w-full sm:top-[74px]"
        />
      </div>

      <Container className="pb-10 lg:pb-14">
        <div className="-mx-2 grid gap-2 md:mx-0 md:grid-cols-2 2xl:grid-cols-3">
          {tracks.map((item, index) => (
            <MediaRow
              key={item.id}
              item={item}
              index={index}
              queue={tracks.map((i) => i.id)}
              showPlayButton={false}
              className="!gap-2 !rounded-xl !p-0 hover:!bg-white/10"
              artworkClassName="!h-14 !w-14 !rounded-xl"
              titleClassName="!text-[16px] !font-semibold !text-white"
              subtitleClassName="!mt-0.5 !text-[14px] !text-white/55"
              menuButtonClassName="!h-10 !w-8 !text-white hover:!bg-white/10"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
