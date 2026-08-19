import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ambientMoodById, ambientMoods, ambientTracksOfMood } from "@/data/music";
import { ambientToPlayable } from "@/lib/media";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaRow } from "@/components/media/MediaRow";
import { Artwork } from "@/components/ui/Artwork";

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

  const tracks = ambientTracksOfMood(mood).map(ambientToPlayable);

  return (
    <div>
      <PageHeader title={found.label} />

      <Container className="pt-4 lg:pt-8">
        {/* Colour-block hero, matching the mood covers in the design */}
        <div className="relative animate-fade-up">
          <Artwork
            gradient={found.cover}
            pattern={found.pattern}
            seed={found.id}
            imageSrc={found.imageSrc}
            rounded="rounded-3xl"
            className="h-44 w-full lg:h-60"
          />
          <div className="absolute inset-0 flex flex-col justify-center px-7">
            <p className="text-[11px] font-semibold tracking-[0.2em] text-white/70 uppercase">
              Ambient Music
            </p>
            <h1 className="mt-1 text-[34px] leading-none font-extrabold tracking-[0.06em] text-white uppercase lg:text-[46px]">
              {found.label}
            </h1>
            <p className="mt-2 text-[13px] text-white/75">
              {tracks.length} tracks · continuous playback
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
          {tracks.map((item, index) => (
            <MediaRow
              key={item.id}
              item={item}
              index={index}
              queue={tracks.map((i) => i.id)}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
