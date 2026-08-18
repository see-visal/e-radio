import type { Metadata } from "next";

import { allHitsEpisodeIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "All Hits" };

const items = resolveMany(allHitsEpisodeIds);

export default function Page() {
  return <CollectionPage title="All Hits" items={items} layout="tile" />;
}
