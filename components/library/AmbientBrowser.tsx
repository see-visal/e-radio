"use client";

import { ambientMoods } from "@/data/music";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MoodTile } from "@/components/library/Tiles";

const categoryTiles = [
  ...ambientMoods,
  ...ambientMoods,
  ambientMoods[0],
];

/** Categories gallery shown from the Discover section's See All action. */
export function AmbientBrowser() {
  return (
    <div>
      <PageHeader title="Ambient Music" />

      <Container className="pt-2 pb-8 lg:pt-8 lg:pb-12">
        <div className="grid grid-cols-2 gap-2.5 lg:gap-3">
          {categoryTiles.map((mood, index) => (
            <MoodTile
              key={`${mood.id}-${index}`}
              mood={mood}
              index={index}
              className="aspect-[2.08]"
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
