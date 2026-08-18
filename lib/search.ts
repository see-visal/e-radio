import { episodes } from "@/data/episodes";
import { ambientTracks, artists, songs } from "@/data/music";
import { programs } from "@/data/programs";
import {
  ambientToPlayable,
  episodeToPlayable,
  programToPlayable,
  songToPlayable,
} from "@/lib/media";
import type { Artist, Playable } from "@/types";

export interface SearchResults {
  items: Playable[];
  artists: Artist[];
  total: number;
}

const contains = (haystack: string, needle: string) =>
  haystack.toLowerCase().includes(needle);

/** Single contains-search across every catalogue. */
export function searchAll(query: string): SearchResults {
  const needle = query.trim().toLowerCase();
  if (!needle) return { items: [], artists: [], total: 0 };

  const items: Playable[] = [
    ...programs
      .filter((p) => contains(`${p.title} ${p.host} ${p.category}`, needle))
      .map(programToPlayable),
    ...episodes
      .filter((e) => contains(`${e.title} ${e.category}`, needle))
      .map(episodeToPlayable),
    ...songs
      .filter((s) => contains(s.title, needle))
      .map(songToPlayable),
    ...ambientTracks
      .filter((t) => contains(`${t.title} ${t.by}`, needle))
      .map(ambientToPlayable),
  ];

  const matchedArtists = artists.filter((a) => contains(a.name, needle));

  return {
    items,
    artists: matchedArtists,
    total: items.length + matchedArtists.length,
  };
}

/** Type-ahead strings — real titles first, then the canned suggestions. */
export function suggestionsFor(query: string, extras: string[]): string[] {
  const needle = query.trim().toLowerCase();
  if (!needle) return [];

  const fromCatalogue = [
    ...programs.map((p) => p.title),
    ...episodes.map((e) => e.title),
    ...songs.map((s) => s.title),
    ...ambientTracks.map((t) => t.title),
    ...artists.map((a) => a.name),
  ].filter((value) => contains(value, needle));

  const canned = extras.filter((value) => contains(value, needle));

  return [...new Set([...canned, ...fromCatalogue])].slice(0, 5);
}
