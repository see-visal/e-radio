import type { Metadata } from "next";

import { specialEpisodeIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "Special by E-Radio" };

const items = resolveMany(specialEpisodeIds);

export default function Page() {
  return <CollectionPage title="Special by E-Radio" items={items} layout="tile" />;
}
