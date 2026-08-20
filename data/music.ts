import type { AmbientMood, AmbientTrack, Artist, Song } from "@/types";

/* ------------------------------------------------------------------ *
 * Song — artists and their tracks
 * ------------------------------------------------------------------ */

export const artists: Artist[] = [
  { id: "suly-pheng", name: "Suly Pheng", albums: 5, followers: 16, imageSrc: "/images/profile.png", cover: ["#0f172a", "#334155"], pattern: "rings" },
  { id: "tep-boprek", name: "Tep Boprek", albums: 6, followers: 21, imageSrc: "/images/covers/music-mix.png", cover: ["#7f1d1d", "#1c1917"], pattern: "dots" },
  { id: "g-devith", name: "G-Devith", albums: 4, followers: 12, imageSrc: "/images/covers/talk-hour.png", cover: ["#b91c1c", "#450a0a"], pattern: "beam" },
  { id: "tep-piseth", name: "Tep Piseth", albums: 1, followers: 8, imageSrc: "/images/thumb-3-modern-journalism.png", cover: ["#1e293b", "#0f172a"], pattern: "grid" },
  { id: "katuch", name: "Katuch", albums: 1, followers: 9, imageSrc: "/images/thumb-4-study-factors.png", cover: ["#ca8a04", "#78350f"], pattern: "waves" },
  { id: "neo", name: "NEO", albums: 1, followers: 6, imageSrc: "/images/card-3-yoga.png", cover: ["#4c1d95", "#1e1b4b"], pattern: "rings" },
  { id: "nuth", name: "Nuth", albums: 1, followers: 5, imageSrc: "/images/card-1-working.png", cover: ["#111827", "#1f2937"], pattern: "dots" },
];

export const artistById = new Map(artists.map((a) => [a.id, a]));

export const songs: Song[] = [
  { id: "in-between-us", title: "In Between Us", artistId: "suly-pheng", cover: ["#fbcfe8", "#c7d2fe"], pattern: "waves", durationSec: 236 },
  { id: "x2-kz", title: "X2 (feat. KZ)", artistId: "suly-pheng", featuring: "KZ", cover: ["#991b1b", "#1c1917"], pattern: "beam", durationSec: 198 },
  { id: "ku-kam", title: "Ku Kam", artistId: "suly-pheng", featuring: "Tena", cover: ["#1e3a8a", "#312e81"], pattern: "grid", durationSec: 254 },
  { id: "tumhom-sne", title: "Tumhom Sne", artistId: "suly-pheng", cover: ["#a78bfa", "#4c1d95"], pattern: "rings", durationSec: 221 },
  { id: "ahchetana", title: "Ahchetana", artistId: "suly-pheng", cover: ["#78350f", "#292524"], pattern: "dots", durationSec: 243 },
  { id: "slow-water", title: "Slow Water", artistId: "tep-boprek", cover: ["#0e7490", "#164e63"], pattern: "waves", durationSec: 208 },
  { id: "neon-letters", title: "Neon Letters", artistId: "g-devith", cover: ["#be123c", "#4c0519"], pattern: "beam", durationSec: 189 },
  { id: "quiet-part", title: "The Quiet Part", artistId: "katuch", cover: ["#d97706", "#7c2d12"], pattern: "grid", durationSec: 231 },
];

export const songById = new Map(songs.map((s) => [s.id, s]));

export function songsOfArtist(artistId: string) {
  return songs.filter((s) => s.artistId === artistId);
}

export function artistName(artistId: string) {
  return artistById.get(artistId)?.name ?? "Unknown";
}

/** "by Suly Pheng" / "by Suly Pheng, Tena" */
export function songCredit(song: Song) {
  const base = artistName(song.artistId);
  return song.featuring ? `${base}, ${song.featuring}` : base;
}

/* ------------------------------------------------------------------ *
 * Ambient Music — moods and their tracks
 * ------------------------------------------------------------------ */

export const ambientMoods: AmbientMood[] = [
  { id: "working", label: "Working", imageSrc: "/images/card-1-working.png", detailBackground: "#2a3446", cover: ["#1e3a8a", "#0f172a"], pattern: "grid" },
  { id: "relaxing", label: "Relaxing", imageSrc: "/images/card-2-relaxing.png", detailBackground: "#9da487", cover: ["#84cc16", "#3f6212"], pattern: "waves" },
  { id: "studying", label: "Studying", imageSrc: "/images/card-5-studying.png", detailBackground: "#cba04f", cover: ["#f59e0b", "#b45309"], pattern: "dots" },
  { id: "yoga", label: "Yoga", imageSrc: "/images/card-3-yoga.png", detailBackground: "#b1abea", cover: ["#a78bfa", "#6d28d9"], pattern: "rings" },
  { id: "sports", label: "Sports", imageSrc: "/images/card-4-sports.png", detailBackground: "#e26442", cover: ["#f97316", "#c2410c"], pattern: "beam" },
];

export const ambientMoodById = new Map(ambientMoods.map((m) => [m.id, m]));

export const ambientTracks: AmbientTrack[] = [
  { id: "waves-of-serenity", title: "Waves of Serenity", by: "Nature Sounds", imageSrc: "/images/thumb-1-tech-trends-2023.png", moods: ["working", "relaxing", "yoga"], cover: ["#0ea5e9", "#0c4a6e"], pattern: "waves", durationSec: 372 },
  { id: "inspire-and-create", title: "Inspire and Create", by: "Lofi Beats", imageSrc: "/images/covers/music-mix.png", moods: ["working", "studying"], cover: ["#f59e0b", "#7c2d12"], pattern: "beam", durationSec: 298 },
  { id: "gentle-rainfall", title: "Gentle Rainfall", by: "Meditation Music", imageSrc: "/images/card-2-relaxing.png", moods: ["relaxing", "yoga"], cover: ["#166534", "#052e16"], pattern: "dots", durationSec: 421 },
  { id: "ethereal-dreams", title: "Ethereal Dreams", by: "Study Music Project", imageSrc: "/images/covers/ambient.png", moods: ["studying", "relaxing"], cover: ["#c084fc", "#4c1d95"], pattern: "rings", durationSec: 356 },
  { id: "midnight-clouds", title: "Midnight Clouds", by: "Lofi Fruits Music", imageSrc: "/images/thumb-5-philosophy.png", moods: ["working", "studying"], cover: ["#1e293b", "#312e81"], pattern: "waves", durationSec: 312 },
  { id: "dreaming-in-blue", title: "Dreaming in Blue", by: "AShamaluevMusic", imageSrc: "/images/card-3-yoga.png", moods: ["relaxing", "yoga"], cover: ["#2563eb", "#1e3a8a"], pattern: "grid", durationSec: 289 },
  { id: "calm-productivity", title: "Calm Productivity", by: "Ambient Lab", imageSrc: "/images/card-1-working.png", moods: ["working"], cover: ["#0d9488", "#134e4a"], pattern: "beam", durationSec: 401 },
  { id: "soft-focus", title: "Soft Focus", by: "Lofi", imageSrc: "/images/thumb-2-alcohol-brain.png", moods: ["working", "studying"], cover: ["#b45309", "#451a03"], pattern: "dots", durationSec: 333 },
  { id: "flow-state", title: "Flow State", by: "Lofi Fruits Music", imageSrc: "/images/thumb-3-modern-journalism.png", moods: ["working", "sports"], cover: ["#334155", "#0f172a"], pattern: "grid", durationSec: 366 },
  { id: "quiet-morning", title: "Quiet Morning Workspace", by: "Chillwave FM", imageSrc: "/images/thumb-4-study-factors.png", moods: ["working", "relaxing"], cover: ["#a16207", "#422006"], pattern: "rings", durationSec: 344 },
  { id: "sunset-vibes", title: "Sunset Vibes", by: "Chillhop Music", imageSrc: "/images/covers/morning-news.png", moods: ["relaxing", "sports"], cover: ["#f97316", "#7c2d12"], pattern: "waves", durationSec: 287 },
  { id: "tranquil-nights", title: "Tranquil Nights", by: "Soulful Music", imageSrc: "/images/covers/talk-hour.png", moods: ["relaxing", "yoga"], cover: ["#1e1b4b", "#4c1d95"], pattern: "dots", durationSec: 398 },
];

export const ambientTrackById = new Map(ambientTracks.map((t) => [t.id, t]));

export function ambientTracksOfMood(moodId: string) {
  return ambientTracks.filter((t) => t.moods.includes(moodId));
}
