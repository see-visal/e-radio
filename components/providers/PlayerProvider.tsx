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

import { storageKeys } from "@/config/app";
import { seededRecentIds } from "@/data/collections";
import { usePersistentState } from "@/hooks/usePersistentState";
import { resolveMany, resolvePlayable } from "@/lib/media";
import type { Playable, PlayerStatus } from "@/types";

const BUFFER_MS = 700;
const MAX_RECENTS = 10;

interface PlayerContextValue {
  current: Playable | null;
  status: PlayerStatus;
  elapsed: number;
  volume: number;
  muted: boolean;
  isPlaying: boolean;
  loading: boolean;
  queue: string[];
  recents: Playable[];
  play: (id: string, queue?: string[]) => void;
  toggle: (id?: string) => void;
  stop: () => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
  skip: (delta: number) => void;
  setVolume: (value: number) => void;
  toggleMute: () => void;
}

const PlayerContext = createContext<PlayerContextValue | null>(null);

/** Simulated playback — no audio element; a mockup drives its own clock. */
export function PlayerProvider({ children }: { children: ReactNode }) {
  const [currentId, setCurrentId] = useState<string | null>(null);
  const [status, setStatus] = useState<PlayerStatus>("idle");
  const [elapsed, setElapsed] = useState(0);
  const [volume, setVolumeState] = useState(0.72);
  const [muted, setMuted] = useState(false);
  const [queue, setQueue] = useState<string[]>([]);

  const [recentIds, setRecentIds] = usePersistentState<string[]>(
    storageKeys.recents,
    seededRecentIds,
  );

  const bufferTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const current = currentId ? (resolvePlayable(currentId) ?? null) : null;

  useEffect(() => {
    if (status !== "playing") return;
    const id = window.setInterval(() => {
      setElapsed((n) => {
        if (!current) return n;
        // Live streams keep counting; finite items loop back to the start.
        if (!current.isLive && n + 1 >= current.durationSec) return 0;
        return n + 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [status, current]);

  useEffect(() => {
    return () => {
      if (bufferTimer.current) clearTimeout(bufferTimer.current);
    };
  }, []);

  const startBuffering = useCallback(() => {
    if (bufferTimer.current) clearTimeout(bufferTimer.current);
    setStatus("loading");
    bufferTimer.current = setTimeout(() => setStatus("playing"), BUFFER_MS);
  }, []);

  const play = useCallback(
    (id: string, nextQueue?: string[]) => {
      if (!resolvePlayable(id)) return;
      if (nextQueue?.length) setQueue(nextQueue);
      setCurrentId(id);
      setElapsed(0);
      startBuffering();
      setRecentIds((prev) =>
        [id, ...prev.filter((x) => x !== id)].slice(0, MAX_RECENTS),
      );
    },
    [setRecentIds, startBuffering],
  );

  const toggle = useCallback(
    (id?: string) => {
      const target = id ?? currentId;
      if (!target) return;
      if (target !== currentId) {
        play(target);
        return;
      }
      setStatus((prev) => (prev === "playing" ? "paused" : "playing"));
    },
    [currentId, play],
  );

  const stop = useCallback(() => {
    if (bufferTimer.current) clearTimeout(bufferTimer.current);
    setCurrentId(null);
    setStatus("idle");
    setElapsed(0);
  }, []);

  const step = useCallback(
    (direction: 1 | -1) => {
      if (!currentId) return;
      const pool = queue.length ? queue : recentIds;
      if (!pool.length) return;
      const index = pool.indexOf(currentId);
      const nextIndex = (index + direction + pool.length) % pool.length;
      play(pool[nextIndex], pool);
    },
    [currentId, play, queue, recentIds],
  );

  const seek = useCallback(
    (seconds: number) => {
      if (!current) return;
      setElapsed(Math.max(0, Math.min(current.durationSec, Math.round(seconds))));
    },
    [current],
  );

  const skip = useCallback(
    (delta: number) => {
      setElapsed((n) => {
        if (!current) return n;
        return Math.max(0, Math.min(current.durationSec, n + delta));
      });
    },
    [current],
  );

  const setVolume = useCallback((value: number) => {
    setVolumeState(Math.min(1, Math.max(0, value)));
    if (value > 0) setMuted(false);
  }, []);

  const recents = useMemo(() => resolveMany(recentIds), [recentIds]);

  const value = useMemo<PlayerContextValue>(
    () => ({
      current,
      status,
      elapsed,
      volume,
      muted,
      isPlaying: status === "playing",
      loading: status === "loading",
      queue,
      recents,
      play,
      toggle,
      stop,
      next: () => step(1),
      previous: () => step(-1),
      seek,
      skip,
      setVolume,
      toggleMute: () => setMuted((m) => !m),
    }),
    [
      current,
      status,
      elapsed,
      volume,
      muted,
      queue,
      recents,
      play,
      toggle,
      stop,
      step,
      seek,
      skip,
      setVolume,
    ],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export function usePlayer(): PlayerContextValue {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer must be used inside <PlayerProvider>");
  return context;
}
