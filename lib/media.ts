import { ambientTrackById } from "@/data/music";
import { songById, songCredit } from "@/data/music";
import { episodeById } from "@/data/episodes";
import { programById } from "@/data/programs";
import { artworkForSeed } from "@/lib/artwork";
import type {
  AmbientTrack,
  Episode,
  Playable,
  Program,
  Song,
} from "@/types";

/* ------------------------------------------------------------------ *
 * Adapters — everything the player can accept becomes a `Playable`.
 * ------------------------------------------------------------------ */

export function programToPlayable(program: Program): Playable {
  return {
    id: program.id,
    kind: "program",
    title: program.title,
    imageSrc: artworkForSeed(program.id),
    subtitle: `${program.category} • ${program.start} - ${program.end}`,
    cover: program.cover,
    pattern: program.pattern,
    durationSec: program.durationSec,
    isLive: program.isLive,
    ownerHref: `/program/${program.id}`,
  };
}

export function episodeToPlayable(episode: Episode): Playable {
  return {
    id: episode.id,
    kind: "episode",
    title: episode.title,
    subtitle: `${episode.category} • ${episode.day} ${episode.start} - ${episode.end}`,
    imageSrc: episode.imageSrc ?? artworkForSeed(episode.programId),
    cover: episode.cover,
    pattern: episode.pattern,
    durationSec: episode.durationSec,
    isLive: false,
    ownerHref: `/program/${episode.programId}`,
  };
}

export function songToPlayable(song: Song): Playable {
  return {
    id: song.id,
    kind: "song",
    title: song.title,
    imageSrc: artworkForSeed(song.id),
    subtitle: `by ${songCredit(song)}`,
    cover: song.cover,
    pattern: song.pattern,
    durationSec: song.durationSec,
    isLive: false,
    ownerHref: `/artist/${song.artistId}`,
  };
}

export function ambientToPlayable(track: AmbientTrack): Playable {
  return {
    id: track.id,
    kind: "ambient",
    title: track.title,
    imageSrc: track.imageSrc ?? artworkForSeed(track.id),
    subtitle: `by ${track.by}`,
    cover: track.cover,
    pattern: track.pattern,
    durationSec: track.durationSec,
    isLive: false,
    ownerHref: "/library/ambient",
  };
}

/**
 * Resolve any content id to a `Playable`. Ids are unique across catalogues,
 * so lists can mix types (saved, recents, search) without carrying a kind.
 */
export function resolvePlayable(id: string): Playable | undefined {
  const program = programById.get(id);
  if (program) return programToPlayable(program);

  const episode = episodeById.get(id);
  if (episode) return episodeToPlayable(episode);

  const song = songById.get(id);
  if (song) return songToPlayable(song);

  const ambient = ambientTrackById.get(id);
  if (ambient) return ambientToPlayable(ambient);

  return undefined;
}

export function resolveMany(ids: readonly string[]): Playable[] {
  return ids
    .map(resolvePlayable)
    .filter((item): item is Playable => Boolean(item));
}

/**
 * Where a row navigates when tapped. Only programs get a landing page of their
 * own; everything else opens straight into the full player, as in the design.
 */
export function detailHref(item: Playable): string {
  return item.kind === "program" ? `/program/${item.id}` : `/play/${item.id}`;
}

/** Full-screen player route. */
export function playerHref(id: string): string {
  return `/play/${id}`;
}
