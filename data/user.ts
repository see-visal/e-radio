import type { Playlist, UserProfile } from "@/types";

export const currentUser: UserProfile = {
  name: "Visal",
  handle: "visalsoeurn9",
  email: "visalsoeurn9@gmail.com",
  initials: "VS",
  likes: 1600,
  following: 2000,
  hoursListened: 160,
  dayPoints: 400,
};

export const seededPlaylists: Playlist[] = [
  {
    id: "mymy",
    name: "myMy",
    owner: "visalsoeurn9",
    programIds: ["morning-news", "khmer-times-radio"],
    songIds: ["tumhom-sne", "in-between-us", "x2-kz"],
  },
];

export const seededSavedEpisodeIds = [
  "ep-cambodia-japan",
  "ep-chinese-youths",
  "ep-government-education",
];

export const seededSavedSongIds = [
  "in-between-us",
  "x2-kz",
  "tumhom-sne",
  "ku-kam",
];

export const seededSavedAmbientIds = [
  "waves-of-serenity",
  "gentle-rainfall",
  "soft-focus",
];

export interface SettingRow {
  id: string;
  labelKey: "notifications" | "downloads" | "privacyPolicy" | "darkMode" | "language";
  href?: string;
  icon: "bell" | "download" | "shield" | "moon" | "globe";
  kind: "link" | "toggle";
}

export const settingsRows: SettingRow[] = [
  { id: "notifications", labelKey: "notifications", href: "/settings/notifications", icon: "bell", kind: "link" },
  { id: "downloads", labelKey: "downloads", href: "/settings/downloads", icon: "download", kind: "link" },
  { id: "privacy", labelKey: "privacyPolicy", href: "/settings/privacy", icon: "shield", kind: "link" },
];

export const appearanceRows: SettingRow[] = [
  { id: "dark-mode", labelKey: "darkMode", icon: "moon", kind: "toggle" },
  { id: "language", labelKey: "language", href: "/settings/language", icon: "globe", kind: "link" },
];
