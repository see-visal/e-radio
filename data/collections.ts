/**
 * The curated rails. Ids only — the pages resolve them against the catalogues
 * so a piece of content is never duplicated in the data layer.
 */

/* ---------------- Discover ---------------- */

export const forYouProgramIds = [
  "talk-hour",
  "music-mix",
  "evening-drive",
  "business-insight",
];

export const forYouEpisodeIds = [
  "ep-chinese-youths",
  "ep-interior-spokesperson",
  "ep-kantha-bopha",
  "ep-modern-journalism",
];

export const trendingEpisodeIds = [
  "ep-minh-chou",
  "ep-vietnamese-students",
  "ep-ai-labor",
  "ep-show-your-work",
  "ep-interior-spokesperson",
  "ep-girls-study",
  "ep-tech-hiring",
  "ep-vr-education",
  "ep-curriculum",
  "ep-scholarship",
  "ep-esports",
  "ep-education-apps",
];

export const newReleaseEpisodeIds = [
  "ep-chinese-youths",
  "ep-cambodia-japan",
  "ep-kantha-bopha",
  "ep-gen-z-tradition",
  "ep-kampong-chhnang",
  "ep-health-study",
  "ep-digital-currency",
  "ep-local-artists",
  "ep-sustainable-fashion",
  "ep-singapore-startups",
  "ep-climate-change",
  "ep-art-exhibition",
];

export const jumpBackInIds = [
  { kind: "program", id: "morning-news" },
  { kind: "episode", id: "ep-minh-chou" },
  { kind: "episode", id: "ep-chinese-youths" },
  { kind: "program", id: "talk-hour" },
  { kind: "episode", id: "ep-alcohol-brain" },
] as const;

export const recommendedEpisodeIds = [
  "ep-coursera",
  "ep-alcohol-brain",
  "ep-modern-journalism",
  "ep-life-factors",
  "ep-philosophy",
  "ep-coursera",
  "ep-esports",
  "ep-vr-education",
];

/* ---------------- Library ---------------- */

export const dailyChoiceProgramIds = [
  "business-insight",
  "evening-drive",
  "talk-hour",
  "music-mix",
];

export const dailyChoiceEpisodeIds = [
  "ep-kantha-bopha",
  "ep-chinese-youths",
  "ep-interior-spokesperson",
];

export const allHitsEpisodeIds = [
  "ep-only-event",
  "ep-putin",
  "ep-baccalaureate",
  "ep-life-factors",
  "ep-modern-journalism",
  "ep-coursera",
  "ep-girls-study",
  "ep-tech-hiring",
];

export const specialEpisodeIds = [
  "ep-philosophy",
  "ep-life-factors",
  "ep-modern-journalism",
  "ep-coursera",
  "ep-alcohol-brain",
  "ep-art-exhibition",
];

/* ---------------- Seeds ---------------- */

export const seededRecentIds = ["morning-news", "ep-minh-chou", "ep-chinese-youths"];

export const seededDownloads = [
  { id: "d1", episodeId: "ep-ai-labor", state: "done" as const },
  { id: "d2", episodeId: "ep-kantha-bopha", state: "done" as const },
  { id: "d3", episodeId: "ep-gen-z-tradition", state: "failed" as const },
  { id: "d4", episodeId: "ep-ai-labor", state: "done" as const },
  { id: "d5", episodeId: "ep-cancer-research", state: "failed" as const },
];

export const seededSearchHistory = [
  "Morning News",
  "Chinese youths",
  "Studying",
  "Alcohol use can damage",
];

export const searchSuggestions = [
  "versace o the floor",
  "verity",
  "versace",
  "vevo",
];
