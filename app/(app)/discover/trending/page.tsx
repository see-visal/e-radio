import type { Metadata } from "next";

import { trendingEpisodeIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "Trending programs" };

const items = resolveMany(trendingEpisodeIds);

export default function Page() {
  return <CollectionPage title="Trending programs" items={items} layout="row" />;
}
