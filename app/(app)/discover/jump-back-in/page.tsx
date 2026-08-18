import type { Metadata } from "next";

import { jumpBackInIds } from "@/data/collections";
import { resolveMany } from "@/lib/media";
import { CollectionPage } from "@/components/discover/CollectionPage";

export const metadata: Metadata = { title: "Jump back in" };

const items = resolveMany(jumpBackInIds.map((entry) => entry.id));

export default function Page() {
  return <CollectionPage title="Jump back in" items={items} layout="compact" />;
}
