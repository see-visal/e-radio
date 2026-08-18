"use client";

import { useSyncExternalStore } from "react";

/** `mounted` never changes after hydration, so nothing needs to subscribe. */
const subscribe = () => () => {};

/**
 * False during SSR and the hydration pass, true afterwards. Gate anything that
 * reads `localStorage` or the clock behind this so the markup stays stable.
 */
export function useMounted(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
}
