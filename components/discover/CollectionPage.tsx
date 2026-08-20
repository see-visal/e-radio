"use client";

import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import {
  CompactCard,
  MediaTile,
  PosterCard,
} from "@/components/media/MediaCards";
import { MediaRow } from "@/components/media/MediaRow";
import type { Playable } from "@/types";

export type CollectionLayout = "poster" | "row" | "compact" | "tile";

/**
 * The "See more" screens. Same data, four presentations — which one is used is
 * decided by the rail the user tapped through from.
 */
export function CollectionPage({
  title,
  items,
  layout,
  showPlayButton = true,
}: {
  title: string;
  items: Playable[];
  layout: CollectionLayout;
  showPlayButton?: boolean;
}) {
  const queue = items.map((item) => item.id);

  return (
    <div>
      <PageHeader title={title} />

      <Container className="pt-4 lg:pt-8">
        {layout === "poster" && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-6">
            {items.map((item, index) => (
              <PosterCard
                key={`${item.id}-${index}`}
                item={item}
                index={index}
                queue={queue}
                className="h-44 lg:h-56"
                showPlayButton={showPlayButton}
              />
            ))}
          </div>
        )}

        {layout === "tile" && (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-6">
            {items.map((item, index) => (
              <MediaTile
                key={`${item.id}-${index}`}
                item={item}
                index={index}
                queue={queue}
              />
            ))}
          </div>
        )}

        {layout === "compact" && (
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-3 2xl:grid-cols-4">
            {items.map((item, index) => (
              <CompactCard
                key={`${item.id}-${index}`}
                item={item}
                index={index}
              />
            ))}
          </div>
        )}

        {layout === "row" && (
          <div className="grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
            {items.map((item, index) => (
              <MediaRow
                key={`${item.id}-${index}`}
                item={item}
                index={index}
                queue={queue}
                showPlayButton={false}
              />
            ))}
          </div>
        )}
      </Container>
    </div>
  );
}
