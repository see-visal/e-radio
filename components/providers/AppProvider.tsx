"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import {
  dictionaries,
  storageKeys,
  type Locale,
  type TranslationKey,
} from "@/config/app";
import {
  seededDownloads,
  seededSearchHistory,
} from "@/data/collections";
import {
  currentUser,
  seededPlaylists,
  seededSavedEpisodeIds,
  seededSavedSongIds,
  seededSavedAmbientIds,
} from "@/data/user";
import { usePersistentState } from "@/hooks/usePersistentState";
import type { DownloadItem, Playlist } from "@/types";

type Theme = "light" | "dark";

export interface Toast {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface AppContextValue {
  hydrated: boolean;
  user: typeof currentUser;

  /* onboarding + auth */
  onboarded: boolean;
  signedIn: boolean;
  completeOnboarding: () => void;
  restartOnboarding: () => void;
  signIn: () => void;
  signOut: () => void;

  /* appearance + language */
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;

  /* onboarding topics */
  topics: string[];
  toggleTopic: (id: string) => void;

  /* saved + playlists */
  saved: string[];
  isSaved: (id: string) => boolean;
  toggleSaved: (id: string) => void;
  playlists: Playlist[];
  createPlaylist: (name: string) => Playlist;
  addToPlaylist: (playlistId: string, id: string, kind: "program" | "song") => void;

  /* downloads */
  downloads: DownloadItem[];
  isDownloaded: (episodeId: string) => boolean;
  addDownload: (episodeId: string) => void;
  removeDownload: (downloadId: string) => void;
  retryDownload: (downloadId: string) => void;

  /* follows + reminders */
  follows: string[];
  isFollowing: (id: string) => boolean;
  toggleFollow: (id: string) => void;
  reminders: string[];
  hasReminder: (id: string) => boolean;
  toggleReminder: (id: string) => void;

  /* notifications */
  allowNotifications: boolean;
  setAllowNotifications: (value: boolean) => void;
  dismissedNotifications: string[];
  dismissNotification: (id: string) => void;
  mutedSources: string[];
  muteSource: (source: string) => void;
  unmuteSource: (source: string) => void;

  /* search */
  searchHistory: string[];
  addSearch: (term: string) => void;
  removeSearch: (term: string) => void;

  /* toasts */
  toast: Toast | null;
  showToast: (message: string, action?: { label: string; onAction: () => void }) => void;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const seededSaved = [
  ...seededSavedEpisodeIds,
  ...seededSavedSongIds,
  ...seededSavedAmbientIds,
];

export function AppProvider({ children }: { children: ReactNode }) {
  const [onboarded, setOnboarded, onboardedReady] = usePersistentState(
    storageKeys.onboarded,
    false,
  );
  const [signedIn, setSignedIn, signedInReady] = usePersistentState(
    storageKeys.signedIn,
    false,
  );
  const [theme, setThemeState] = usePersistentState<Theme>(
    storageKeys.theme,
    "light",
  );
  const [locale, setLocaleState] = usePersistentState<Locale>(
    storageKeys.locale,
    "en",
  );
  const [topics, setTopics] = usePersistentState<string[]>(
    storageKeys.genres,
    [],
  );
  const [saved, setSaved] = usePersistentState<string[]>(
    storageKeys.saved,
    seededSaved,
  );
  const [playlists, setPlaylists] = usePersistentState<Playlist[]>(
    storageKeys.playlists,
    seededPlaylists,
  );
  const [downloads, setDownloads] = usePersistentState<DownloadItem[]>(
    storageKeys.downloads,
    seededDownloads,
  );
  const [follows, setFollows] = usePersistentState<string[]>(
    storageKeys.follows,
    ["morning-news"],
  );
  const [reminders, setReminders] = usePersistentState<string[]>(
    storageKeys.reminders,
    [],
  );
  const [allowNotifications, setAllowNotifications] = usePersistentState(
    storageKeys.allowNotifications,
    true,
  );
  const [dismissed, setDismissed] = usePersistentState<string[]>(
    storageKeys.dismissedNotifications,
    [],
  );
  const [mutedSources, setMutedSources] = usePersistentState<string[]>(
    storageKeys.mutedSources,
    [],
  );
  const [searchHistory, setSearchHistory] = usePersistentState<string[]>(
    storageKeys.searchHistory,
    seededSearchHistory,
  );

  const [toast, setToast] = useState<Toast | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastSeq = useRef(0);

  /* Paint the theme onto <html> so CSS variables swap. */
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    };
  }, []);

  const showToast = useCallback(
    (message: string, action?: { label: string; onAction: () => void }) => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
      toastSeq.current += 1;
      setToast({
        id: toastSeq.current,
        message,
        actionLabel: action?.label,
        onAction: action?.onAction,
      });
      toastTimer.current = setTimeout(() => setToast(null), 3200);
    },
    [],
  );

  const toggleSaved = useCallback(
    (id: string) => {
      setSaved((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [id, ...prev],
      );
    },
    [setSaved],
  );

  const createPlaylist = useCallback(
    (name: string) => {
      const playlist: Playlist = {
        id: `pl-${Date.now()}`,
        name: name.trim() || "New playlist",
        owner: currentUser.handle,
        programIds: [],
        songIds: [],
      };
      setPlaylists((prev) => [...prev, playlist]);
      return playlist;
    },
    [setPlaylists],
  );

  const addToPlaylist = useCallback(
    (playlistId: string, id: string, kind: "program" | "song") => {
      setPlaylists((prev) =>
        prev.map((playlist) => {
          if (playlist.id !== playlistId) return playlist;
          const key = kind === "song" ? "songIds" : "programIds";
          if (playlist[key].includes(id)) return playlist;
          return { ...playlist, [key]: [...playlist[key], id] };
        }),
      );
    },
    [setPlaylists],
  );

  const addDownload = useCallback(
    (episodeId: string) => {
      setDownloads((prev) => [
        { id: `d-${Date.now()}`, episodeId, state: "done" as const },
        ...prev,
      ]);
    },
    [setDownloads],
  );

  const value = useMemo<AppContextValue>(
    () => ({
      hydrated: onboardedReady && signedInReady,
      user: currentUser,

      onboarded,
      signedIn,
      completeOnboarding: () => setOnboarded(true),
      restartOnboarding: () => setOnboarded(false),
      signIn: () => setSignedIn(true),
      signOut: () => setSignedIn(false),

      theme,
      setTheme: setThemeState,
      toggleTheme: () => setThemeState((t) => (t === "dark" ? "light" : "dark")),
      locale,
      setLocale: setLocaleState,
      t: (key: TranslationKey) => dictionaries[locale][key],

      topics,
      toggleTopic: (id: string) =>
        setTopics((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        ),

      saved,
      isSaved: (id: string) => saved.includes(id),
      toggleSaved,
      playlists,
      createPlaylist,
      addToPlaylist,

      downloads,
      isDownloaded: (episodeId: string) =>
        downloads.some((d) => d.episodeId === episodeId),
      addDownload,
      removeDownload: (downloadId: string) =>
        setDownloads((prev) => prev.filter((d) => d.id !== downloadId)),
      retryDownload: (downloadId: string) =>
        setDownloads((prev) =>
          prev.map((d) => (d.id === downloadId ? { ...d, state: "done" } : d)),
        ),

      follows,
      isFollowing: (id: string) => follows.includes(id),
      toggleFollow: (id: string) =>
        setFollows((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        ),
      reminders,
      hasReminder: (id: string) => reminders.includes(id),
      toggleReminder: (id: string) =>
        setReminders((prev) =>
          prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
        ),

      allowNotifications,
      setAllowNotifications,
      dismissedNotifications: dismissed,
      dismissNotification: (id: string) =>
        setDismissed((prev) => (prev.includes(id) ? prev : [...prev, id])),
      mutedSources,
      muteSource: (source: string) =>
        setMutedSources((prev) => (prev.includes(source) ? prev : [...prev, source])),
      unmuteSource: (source: string) =>
        setMutedSources((prev) => prev.filter((item) => item !== source)),

      searchHistory,
      addSearch: (term: string) => {
        const value = term.trim();
        if (!value) return;
        setSearchHistory((prev) =>
          [value, ...prev.filter((x) => x !== value)].slice(0, 8),
        );
      },
      removeSearch: (term: string) =>
        setSearchHistory((prev) => prev.filter((x) => x !== term)),

      toast,
      showToast,
      dismissToast: () => setToast(null),
    }),
    [
      onboardedReady,
      signedInReady,
      onboarded,
      signedIn,
      setOnboarded,
      setSignedIn,
      theme,
      setThemeState,
      locale,
      setLocaleState,
      topics,
      setTopics,
      saved,
      toggleSaved,
      playlists,
      createPlaylist,
      addToPlaylist,
      downloads,
      addDownload,
      setDownloads,
      follows,
      setFollows,
      reminders,
      setReminders,
      allowNotifications,
      setAllowNotifications,
      dismissed,
      setDismissed,
      mutedSources,
      setMutedSources,
      searchHistory,
      setSearchHistory,
      toast,
      showToast,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used inside <AppProvider>");
  return context;
}
