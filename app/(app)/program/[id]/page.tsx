import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { episodes, episodesOfProgram } from "@/data/episodes";
import { getProgram, programs } from "@/data/programs";
import { episodeToPlayable } from "@/lib/media";
import { EntityPage } from "@/components/detail/EntityPage";

export function generateStaticParams() {
  return programs.map((program) => ({ id: program.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/program/[id]">): Promise<Metadata> {
  const { id } = await params;
  const program = getProgram(id);
  return { title: program?.title ?? "Program" };
}

export default async function ProgramPage({ params }: PageProps<"/program/[id]">) {
  const { id } = await params;
  const program = getProgram(id);
  if (!program) notFound();

  const own = episodesOfProgram(id).map(episodeToPlayable);
  const others = episodes
    .filter((episode) => episode.programId !== id)
    .map(episodeToPlayable);

  return (
    <EntityPage
      id={program.id}
      name={program.title}
      meta={`${program.category} • Radio`}
      followers={program.followers}
      cover={program.cover}
      pattern={program.pattern}
      description={program.description}
      showPlayButton={false}
      sections={[
        { id: "latest", title: "Latest Updated", items: own.slice(0, 4) },
        { id: "recommended", title: "Recommended for you", items: others.slice(0, 4) },
        { id: "upcoming", title: "Upcoming", items: others.slice(4, 7) },
      ]}
    />
  );
}
