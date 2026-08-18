import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { artistById, artists, songs, songsOfArtist } from "@/data/music";
import { songToPlayable } from "@/lib/media";
import { EntityPage } from "@/components/detail/EntityPage";

export function generateStaticParams() {
  return artists.map((artist) => ({ id: artist.id }));
}

export async function generateMetadata({
  params,
}: PageProps<"/artist/[id]">): Promise<Metadata> {
  const { id } = await params;
  return { title: artistById.get(id)?.name ?? "Artist" };
}

export default async function ArtistPage({ params }: PageProps<"/artist/[id]">) {
  const { id } = await params;
  const artist = artistById.get(id);
  if (!artist) notFound();

  const own = songsOfArtist(id).map(songToPlayable);
  const others = songs
    .filter((song) => song.artistId !== id)
    .map(songToPlayable);

  return (
    <EntityPage
      id={artist.id}
      name={artist.name}
      meta={`${artist.albums} Album • Song`}
      followers={artist.followers}
      cover={artist.cover}
      pattern={artist.pattern}
      sections={[
        { id: "latest", title: "Latest Updated", items: own.slice(0, 2) },
        { id: "recommended", title: "Recommended for you", items: own.slice(2, 5) },
        { id: "upcoming", title: "Upcoming", items: others.slice(0, 3) },
      ]}
    />
  );
}
