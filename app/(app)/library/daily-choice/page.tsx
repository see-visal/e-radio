import type { Metadata } from "next";

import { dailyChoiceEpisodeIds, dailyChoiceProgramIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "Daily Choice" };

const items = resolveMany([...dailyChoiceProgramIds, ...dailyChoiceEpisodeIds]);

export default function Page() {
  return (
    <CollectionPage
      title="Daily Choice"
      items={items}
      layout="poster"
      showPlayButton={false}
    />
  );
}
