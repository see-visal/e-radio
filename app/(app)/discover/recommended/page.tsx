import type { Metadata } from "next";

import { recommendedEpisodeIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "Recommended programs" };

const items = resolveMany(recommendedEpisodeIds);

export default function Page() {
  return <CollectionPage title="Recommended programs" items={items} layout="tile" />;
}
