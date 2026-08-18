"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * `useState` that mirrors into `localStorage`.
 *
 * The first render always returns `initial` so server and client markup match;
 * the stored value is merged in after mount. `hydrated` tells callers when the
 * real value has landed.
 */
export function usePersistentState<T>(
  key: string,
  initial: T,
): [T, (next: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(initial);
  const [hydrated, setHydrated] = useState(false);
  const keyRef = useRef(key);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(keyRef.current);
      if (raw !== null) setValue(JSON.parse(raw) as T);
    } catch {
      // Private mode or corrupted entry — fall back to the initial value.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(keyRef.current, JSON.stringify(value));
    } catch {
      // Storage full or blocked; the mockup still works in memory.
    }
  }, [value, hydrated]);

  const update = useCallback((next: T | ((prev: T) => T)) => {
    setValue((prev) =>
      typeof next === "function" ? (next as (p: T) => T)(prev) : next,
    );
  }, []);

  return [value, update, hydrated];
}
