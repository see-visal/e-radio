/* ------------------------------------------------------------------ *
 * Artwork
 * ------------------------------------------------------------------ */

/** Two gradient stops used by the local-art fallback renderer. */
export type Gradient = [string, string];

/** Decorative overlay picked per item so tiles do not all look alike. */
export type ArtPattern = "waves" | "rings" | "grid" | "beam" | "dots";

/* ------------------------------------------------------------------ *
 * Content
 * ------------------------------------------------------------------ */

export type MediaKind = "program" | "episode" | "song" | "ambient";

/** A radio show / station: the thing you follow and that goes live. */
export interface Program {
  id: string;
  title: string;
  host: string;
  category: string;
  /** Daily broadcast window, e.g. "6:00" – "9:00". */
  start: string;
  end: string;
  listening: number;
  followers: number;
  isLive: boolean;
  cover: Gradient;
  pattern: ArtPattern;
  description: string;
  durationSec: number;
}

/** A single broadcast item — the news/talk rows all over the app. */
export interface Episode {
  id: string;
  title: string;
  imageSrc?: string;
  category: string;
  /** Short weekday label as shown in the design ("Wed", "Thu"). */
  day: string;
  start: string;
  end: string;
  programId: string;
  cover: Gradient;
  pattern: ArtPattern;
  durationSec: number;
}

export interface Artist {
  id: string;
  name: string;
  albums: number;
  followers: number;
  imageSrc?: string;
  cover: Gradient;
  pattern: ArtPattern;
}

export interface Song {
  id: string;
  title: string;
  artistId: string;
  /** Extra credited artists, rendered as "by A, B". */
  featuring?: string;
  cover: Gradient;
  pattern: ArtPattern;
  durationSec: number;
}

export interface AmbientMood {
  id: string;
  label: string;
  imageSrc: string;
  /** Solid colour used to continue the mood artwork into its detail page. */
  detailBackground: string;
  cover: Gradient;
  pattern: ArtPattern;
}

export interface AmbientTrack {
  id: string;
  title: string;
  by: string;
  imageSrc?: string;
  moods: string[];
  cover: Gradient;
  pattern: ArtPattern;
  durationSec: number;
}

/* ------------------------------------------------------------------ *
 * Playback
 * ------------------------------------------------------------------ */

export type PlayerStatus = "idle" | "loading" | "playing" | "paused";

/** Everything the player needs, whatever the source type. */
export interface Playable {
  id: string;
  kind: MediaKind;
  title: string;
  subtitle: string;
  imageSrc?: string;
  cover: Gradient;
  pattern: ArtPattern;
  durationSec: number;
  isLive: boolean;
  /** Route of the owning program/artist, for "Go to artist". */
  ownerHref?: string;
}

/* ------------------------------------------------------------------ *
 * App surfaces
 * ------------------------------------------------------------------ */

export interface NotificationItem {
  id: string;
  title: string;
  source: string;
  timeAgo: string;
  important: boolean;
  avatar: Gradient;
  thumb: Gradient;
  pattern: ArtPattern;
  href: string;
}

export interface ScheduleEvent {
  id: string;
  title: string;
  category: string;
  /** ISO date, `YYYY-MM-DD`. */
  date: string;
  start: string;
  end: string;
  cover: Gradient;
  pattern: ArtPattern;
  venue?: string;
}

export interface Comment {
  id: string;
  author: string;
  body: string;
  timeAgo: string;
  likes: number;
  avatar: Gradient;
  replies?: Comment[];
}

export interface Playlist {
  id: string;
  name: string;
  owner: string;
  programIds: string[];
  songIds: string[];
}

export interface DownloadItem {
  id: string;
  episodeId: string;
  /** `failed` renders the (!) badge and the retry menu. */
  state: "done" | "failed";
}

export interface UserProfile {
  name: string;
  handle: string;
  email: string;
  initials: string;
  likes: number;
  following: number;
  hoursListened: number;
  dayPoints: number;
}
