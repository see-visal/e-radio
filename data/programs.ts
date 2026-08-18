import type { Program } from "@/types";

/**
 * Radio shows — the entities you follow, that go live and own episodes.
 * Artwork keeps a gradient + pattern pair as fallback metadata; the UI prefers
 * the local cover assets resolved by `lib/artwork.ts`.
 */
export const programs: Program[] = [
  {
    id: "morning-news",
    title: "Morning News",
    host: "with Sophea Chan",
    category: "News & Politics",
    start: "6:00",
    end: "9:00",
    listening: 168,
    followers: 36,
    isLive: true,
    cover: ["#f59e0b", "#1e3a8a"],
    pattern: "beam",
    description:
      "The stories shaping the day, read plainly. Three hours of headlines, interviews and traffic from the studio downtown.",
    durationSec: 4344,
  },
  {
    id: "talk-hour",
    title: "Talk Hour",
    host: "with David Lin",
    category: "Talk, Culture",
    start: "12:00",
    end: "13:00",
    listening: 96,
    followers: 24,
    isLive: true,
    cover: ["#7c2d12", "#111827"],
    pattern: "rings",
    description:
      "One guest, one hour, no interruptions. David Lin talks to the people behind the week's biggest stories.",
    durationSec: 3600,
  },
  {
    id: "music-mix",
    title: "Music Mix",
    host: "Top Hits All Day",
    category: "Music",
    start: "0:00",
    end: "23:59",
    listening: 412,
    followers: 188,
    isLive: true,
    cover: ["#db2777", "#4338ca"],
    pattern: "waves",
    description:
      "Wall-to-wall chart music with no talking over the intros. Refreshed every morning.",
    durationSec: 86340,
  },
  {
    id: "evening-drive",
    title: "Evening Drive",
    host: "with Mark Linda",
    category: "Music, Talk",
    start: "17:00",
    end: "19:00",
    listening: 204,
    followers: 71,
    isLive: false,
    cover: ["#0f172a", "#f97316"],
    pattern: "beam",
    description:
      "Two hours to get you home — request lines open, traffic on the tens.",
    durationSec: 7200,
  },
  {
    id: "business-insight",
    title: "Business Insight",
    host: "with Olivia Green",
    category: "Economy",
    start: "8:00",
    end: "9:30",
    listening: 132,
    followers: 58,
    isLive: false,
    cover: ["#1e40af", "#0ea5e9"],
    pattern: "grid",
    description:
      "Markets, policy and the companies behind them, explained without the jargon.",
    durationSec: 5400,
  },
  {
    id: "night-signal",
    title: "Night Signal",
    host: "with Olivia Green",
    category: "Talk, Stories",
    start: "22:00",
    end: "1:00",
    listening: 88,
    followers: 41,
    isLive: false,
    cover: ["#4c1d95", "#0f172a"],
    pattern: "dots",
    description: "Callers welcome after midnight. Stories, insomnia and long silences.",
    durationSec: 10800,
  },
  {
    id: "khmer-times-radio",
    title: "Khmer Times Radio",
    host: "with Vichea Sok",
    category: "National news",
    start: "7:00",
    end: "8:00",
    listening: 154,
    followers: 63,
    isLive: true,
    cover: ["#b91c1c", "#f59e0b"],
    pattern: "grid",
    description: "National reporting from Phnom Penh, updated through the day.",
    durationSec: 3600,
  },
  {
    id: "study-lab",
    title: "Study Lab",
    host: "with Dara Prom",
    category: "Education report",
    start: "9:00",
    end: "10:30",
    listening: 74,
    followers: 29,
    isLive: false,
    cover: ["#047857", "#065f46"],
    pattern: "rings",
    description: "Learning, schools and the research that changes how we teach.",
    durationSec: 5400,
  },
  {
    id: "tech-frontier",
    title: "Tech Frontier",
    host: "with Nara Kim",
    category: "Technology news",
    start: "11:00",
    end: "12:00",
    listening: 121,
    followers: 47,
    isLive: true,
    cover: ["#0891b2", "#1e1b4b"],
    pattern: "grid",
    description: "What shipped this week and whether it actually matters.",
    durationSec: 3600,
  },
  {
    id: "wellness-hour",
    title: "Wellness Hour",
    host: "with Chantha Meas",
    category: "Health and beauty",
    start: "10:00",
    end: "11:00",
    listening: 97,
    followers: 33,
    isLive: false,
    cover: ["#059669", "#14b8a6"],
    pattern: "waves",
    description: "Sleep, food and the small habits that add up.",
    durationSec: 3600,
  },
];

export const programById = new Map(programs.map((p) => [p.id, p]));

export function getProgram(id: string): Program | undefined {
  return programById.get(id);
}

export const livePrograms = programs.filter((p) => p.isLive);

/** The card the Discover screen opens with. */
export const onAirProgram = programs[0];
