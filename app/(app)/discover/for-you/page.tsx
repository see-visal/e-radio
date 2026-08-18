import type { Metadata } from "next";

import { forYouEpisodeIds, forYouProgramIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "For You" };

const items = resolveMany([
  forYouProgramIds[0],
  forYouProgramIds[1],
  forYouEpisodeIds[0],
  forYouEpisodeIds[1],
  forYouProgramIds[2],
  forYouProgramIds[3],
  forYouEpisodeIds[2],
  forYouEpisodeIds[3],
]);

export default function Page() {
  return <CollectionPage title="For You" items={items} layout="poster" />;
}
