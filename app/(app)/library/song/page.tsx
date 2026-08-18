import type { Metadata } from "next";

import { artists } from "@/data/music";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ArtistRow } from "@/components/library/Tiles";

export const metadata: Metadata = { title: "Song" };

export default function Page() {
  return (
    <div>
      <PageHeader title="Song" />
      <Container className="pt-4 lg:pt-8">
        <div className="grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
          {artists.map((artist, index) => (
            <ArtistRow key={artist.id} artist={artist} index={index} />
          ))}
        </div>
      </Container>
    </div>
  );
}
