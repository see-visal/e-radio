import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { episodes, episodeById } from "@/data/episodes";
import { ambientTracks, songs, songById, artistById } from "@/data/music";
import { getProgram, programs } from "@/data/programs";
import { resolvePlayable } from "@/lib/media";
import { FullPlayer } from "@/components/player/FullPlayer";

export function generateStaticParams() {
  return [
    ...programs.map((p) => ({ id: p.id })),
    ...episodes.map((e) => ({ id: e.id })),
    ...songs.map((s) => ({ id: s.id })),
    ...ambientTracks.map((t) => ({ id: t.id })),
  ];
}

export async function generateMetadata({
  params,
}: PageProps<"/play/[id]">): Promise<Metadata> {
  const { id } = await params;
  const item = resolvePlayable(id);
  return { title: item?.title ?? "Now Playing" };
}

/** Owner name plus its listening/follower counts, whatever the content type. */
function ownerOf(id: string) {
  const program = getProgram(id);
  if (program) {
    return {
      name: program.title,
      listening: program.listening,
      followers: program.followers,
    };
  }

  const episode = episodeById.get(id);
  if (episode) {
    const parent = getProgram(episode.programId);
    return {
      name: parent?.title ?? episode.category,
      listening: parent?.listening ?? 0,
      followers: parent?.followers ?? 0,
    };
  }

  const song = songById.get(id);
  if (song) {
    const artist = artistById.get(song.artistId);
    return {
      name: artist?.name ?? "Song",
      listening: 0,
      followers: artist?.followers ?? 0,
    };
  }

  const ambient = ambientTracks.find((track) => track.id === id);
  return {
    name: ambient?.by ?? "E-Radio",
    listening: 0,
    followers: 0,
  };
}

export default async function PlayPage({ params }: PageProps<"/play/[id]">) {
  const { id } = await params;
  const item = resolvePlayable(id);
  if (!item) notFound();

  const owner = ownerOf(id);

  // Queue: everything of the same kind, so next/previous stay coherent.
  const pool =
    item.kind === "song"
      ? songs.map((s) => s.id)
      : item.kind === "ambient"
        ? ambientTracks.map((t) => t.id)
        : item.kind === "program"
          ? programs.map((p) => p.id)
          : episodes.map((e) => e.id);

  return (
    <FullPlayer
      item={item}
      ownerName={owner.name}
      listening={owner.listening}
      followers={owner.followers}
      queue={pool}
    />
  );
}
