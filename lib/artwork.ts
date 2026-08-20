import { hashOf } from "@/lib/utils";

/** Local content artwork, kept in one place so assets can be swapped later. */
const coverAssets = [
  "/images/covers/morning-news.png",
  "/images/covers/music-mix.png",
  "/images/covers/talk-hour.png",
  "/images/covers/ambient.png",
] as const;

const musicIds = new Set([
  "in-between-us",
  "x2-kz",
  "ku-kam",
  "tumhom-sne",
  "ahchetana",
  "slow-water",
  "neon-letters",
  "quiet-part",
  "suly-pheng",
  "tep-boprek",
  "g-devith",
  "tep-piseth",
  "katuch",
  "neo",
  "nuth",
  "music-mix",
]);

const ambientIds = new Set([
  "working",
  "relaxing",
  "studying",
  "yoga",
  "sports",
  "waves-of-serenity",
  "inspire-and-create",
  "gentle-rainfall",
  "ethereal-dreams",
  "midnight-clouds",
  "dreaming-in-blue",
  "calm-productivity",
  "soft-focus",
  "flow-state",
  "quiet-morning",
  "sunset-vibes",
  "tranquil-nights",
]);

/** Resolve a local image for any artwork seed, with stable variety for mock data. */
export function artworkForSeed(seed: string): string {
  if (ambientIds.has(seed)) return coverAssets[3];
  if (musicIds.has(seed)) return coverAssets[1];
  if (seed === "morning-news" || seed === "khmer-times-radio") {
    return coverAssets[0];
  }
  if (seed === "talk-hour") return coverAssets[2];
  if (seed === "music-mix") return coverAssets[1];
  return coverAssets[hashOf(seed) % coverAssets.length];
}
