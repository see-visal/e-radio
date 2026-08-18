"use client";

import { useState } from "react";

import { ambientMoods, ambientTracksOfMood } from "@/data/music";
import { ambientToPlayable } from "@/lib/media";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { MediaRow } from "@/components/media/MediaRow";
import { ChipRow } from "@/components/ui/Controls";

/** Ambient Music list with the mood filter chips from the design. */
export function AmbientBrowser({ initialMood }: { initialMood?: string }) {
  const [mood, setMood] = useState(initialMood ?? ambientMoods[0].id);
  const tracks = ambientTracksOfMood(mood).map(ambientToPlayable);

  return (
    <div>
      <PageHeader title="Ambient Music" />

      <Container className="pt-4 lg:pt-8">
        <ChipRow
          options={ambientMoods.map((m) => ({ id: m.id, label: m.label }))}
          value={mood}
          onChange={setMood}
          className="-mx-5 px-5 lg:mx-0 lg:px-0"
        />

        <div key={mood} className="mt-4 grid gap-1 md:grid-cols-2 2xl:grid-cols-3">
          {tracks.map((item, index) => (
            <MediaRow
              key={item.id}
              item={item}
              index={index}
              queue={tracks.map((i) => i.id)}
            />
          ))}
        </div>
      </Container>
    </div>
  );
}
