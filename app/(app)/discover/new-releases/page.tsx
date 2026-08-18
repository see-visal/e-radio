import type { Metadata } from "next";

import { newReleaseEpisodeIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "New releases" };

const items = resolveMany(newReleaseEpisodeIds);

export default function Page() {
  return <CollectionPage title="New releases" items={items} layout="row" />;
}
