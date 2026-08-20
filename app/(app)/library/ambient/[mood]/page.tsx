import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { ambientMoodById, ambientMoods, ambientTracksOfMood } from "@/data/music";
import { ambientToPlayable } from "@/lib/media";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaRow } from "@/components/media/MediaRow";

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
      <PageHeader title="Ambient Music" />

      <Container className="pt-3 lg:pt-8">
        <nav
          aria-label="Ambient categories"
          className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-1"
        >
          {ambientMoods.map((mood) => {
            const active = mood.id === found.id;
            return (
              <Link
                key={mood.id}
                href={`/library/ambient/${mood.id}`}
                aria-current={active ? "page" : undefined}
                className={
                  active
                    ? "shrink-0 rounded-full bg-brand-500 px-4 py-2 text-[16px] font-medium text-white shadow-[0_6px_16px_rgba(106,108,241,0.22)]"
                    : "shrink-0 rounded-full bg-card px-4 py-2 text-[16px] font-medium text-ink-soft ring-1 ring-line transition-colors hover:text-ink"
                }
              >
                {mood.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-5 grid gap-3">
          {tracks.map((item, index) => (
            <MediaRow
              key={item.id}
              item={item}
              index={index}
              queue={tracks.map((i) => i.id)}
              showPlayButton={false}
              className="!rounded-none !p-0"
              artworkClassName="!h-20 !w-20 !rounded-2xl"
              titleClassName="!text-[20px] !font-medium !tracking-tight"
              subtitleClassName="!text-[17px] !text-ink-soft"
              menuButtonClassName="!h-10 !w-10 !text-ink"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
